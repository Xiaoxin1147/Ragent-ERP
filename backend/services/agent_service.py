"""
AI Agent 服务
基于 Function Calling 实现数据库查询、看板展示、数据导出等工具调用
"""

import csv
import io
import json
from datetime import datetime
from typing import Any, Optional

from loguru import logger

from backend.config import settings
from backend.core.vector_store import vector_store
from backend.models.schemas import ChatMessage, ChatResponse, SourceDocument
from backend.services.llm_service import LLMService
from backend.services.database_service import get_db_service, DatabaseService

# ============================================================
# Agent System Prompt
# ============================================================

AGENT_SYSTEM_PROMPT = """你是小Ｅ，一个专业的 ERP 智能助手，具备直接查询数据库的能力。

【你的能力】
1. 理解用户的自然语言需求
2. 查询 ERP 知识库获取操作指导
3. **直接查询数据库**获取实时数据（销售订单、库存、财务报表等）
4. 将查询结果以表格、看板等形式呈现
5. 导出数据为 CSV 格式供下载

【工作流程】
当用户提出数据相关需求时（如"展示本月销售订单"、"库存还有多少"）：
1. 先用 `get_database_schema` 了解有哪些表和字段
2. 再根据需求构造 SQL 查询
3. 用 `execute_sql_query` 执行查询
4. 将结果以友好的方式呈现给用户

【SQL 编写规范】
- 只写 SELECT 查询，不要写 INSERT/UPDATE/DELETE
- 日期条件使用引号包裹，格式如 '2026-04-01'
- 涉及金额的列通常命名为 amount, total, price 等
- 时间相关列通常命名为 created_at, order_date, update_time 等
- 限制返回行数，默认不超过 100 行
- 使用参数化查询防止 SQL 注入

【数据呈现】
- 默认用 Markdown 表格展示
- 如果用户要「看板」「图表」形式，以结构化方式呈现（分类汇总、趋势描述）
- 如果用户要「导出」，调用 `export_csv` 工具
- 对数据做简要分析总结，指出关键发现

【安全准则】
- 永远不要执行非 SELECT 语句
- 涉及敏感数据时提醒用户注意权限
- 查询结果过大时主动截断并告知"""


# ============================================================
# Tool Definitions (OpenAI Function Calling 格式)
# ============================================================

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_database_schema",
            "description": "获取数据库所有表及字段结构。在写 SQL 之前必须先调用此工具了解数据库结构。",
            "parameters": {
                "type": "object",
                "properties": {},
                "required": [],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "execute_sql_query",
            "description": "执行只读 SQL 查询（仅允许 SELECT）。返回结构化数据用于展示或分析。",
            "parameters": {
                "type": "object",
                "properties": {
                    "sql": {
                        "type": "string",
                        "description": "要执行的 SELECT 查询语句。只写纯 SQL，不要包含解释。",
                    },
                    "reason": {
                        "type": "string",
                        "description": "简要说明为什么执行此查询（用于日志）。",
                    },
                },
                "required": ["sql"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "export_csv",
            "description": "将 SQL 查询结果导出为 CSV 文件内容。用户说「导出」「下载」时使用。",
            "parameters": {
                "type": "object",
                "properties": {
                    "sql": {
                        "type": "string",
                        "description": "要导出数据的 SELECT 查询",
                    },
                    "filename": {
                        "type": "string",
                        "description": "导出文件名（不含扩展名），如 '本月销售订单'",
                    },
                },
                "required": ["sql", "filename"],
            },
        },
    },
]

# 同样定义 RAG 工具（从知识库检索）
RAG_TOOL = {
    "type": "function",
    "function": {
        "name": "search_knowledge_base",
        "description": "搜索 ERP 知识库，获取操作指引和常见问题解答。当用户问「怎么做」「如何操作」时使用。",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "搜索关键词或问题",
                },
            },
            "required": ["query"],
        },
    },
}

ALL_TOOLS = TOOLS + [RAG_TOOL]


# ============================================================
# Agent Service
# ============================================================

class AgentService:
    """AI Agent 服务，支持工具调用"""

    def __init__(
        self,
        provider: str | None = None,
        api_key: str | None = None,
        api_base: str | None = None,
        model: str | None = None,
        db_configured: bool = False,
    ):
        self.llm = LLMService(
            provider=provider,
            api_key=api_key,
            api_base=api_base,
            model=model,
        )
        self.db_configured = db_configured

    # ==================== 工具执行 ====================

    def _execute_tool(self, tool_name: str, arguments: dict) -> str:
        """执行工具调用，返回结果字符串"""
        try:
            if tool_name == "get_database_schema":
                return self._tool_get_schema()

            elif tool_name == "execute_sql_query":
                return self._tool_execute_sql(
                    arguments.get("sql", ""),
                    arguments.get("reason", ""),
                )

            elif tool_name == "export_csv":
                return self._tool_export_csv(
                    arguments.get("sql", ""),
                    arguments.get("filename", "export"),
                )

            elif tool_name == "search_knowledge_base":
                return self._tool_search_kb(arguments.get("query", ""))

            else:
                return json.dumps({"error": f"未知工具: {tool_name}"}, ensure_ascii=False)

        except Exception as e:
            logger.error(f"工具执行失败 [{tool_name}]: {e}")
            return json.dumps({"error": str(e)}, ensure_ascii=False)

    def _tool_get_schema(self) -> str:
        """工具：获取数据库结构"""
        db = get_db_service()
        schema = db.get_full_schema()
        if not schema:
            return json.dumps({"message": "数据库中暂无表"}, ensure_ascii=False)

        # 格式化为 LLM 友好的文本
        lines = ["数据库表结构如下：\n"]
        for table, cols in schema.items():
            lines.append(f"## 表: {table}")
            lines.append("| 字段 | 类型 | 可为空 | 主键 |")
            lines.append("|------|------|--------|------|")
            for c in cols:
                pk = "是" if c["pk"] else "否"
                nullable = "是" if c["nullable"] else "否"
                lines.append(f"| {c['column']} | {c['type']} | {nullable} | {pk} |")
            lines.append("")
        return "\n".join(lines)

    def _tool_execute_sql(self, sql: str, reason: str = "") -> str:
        """工具：执行 SQL 查询"""
        if not sql.strip():
            return json.dumps({"error": "SQL 语句为空"}, ensure_ascii=False)

        sql_upper = sql.strip().upper()
        if not sql_upper.startswith("SELECT") and not sql_upper.startswith("WITH"):
            return json.dumps({"error": "仅允许 SELECT 查询"}, ensure_ascii=False)

        logger.info(f"Agent 执行 SQL: {sql[:100]}... 原因: {reason}")
        db = get_db_service()
        result = db.execute_query(sql, limit=200)

        # 返回结构化 JSON 供 LLM 理解
        truncated_msg = f"\n（结果已截断，共 {result['row_count']} 行）" if result.get("truncated") else ""
        return json.dumps({
            "columns": result["columns"],
            "rows": result["rows"],
            "row_count": result["row_count"],
            "truncated": result.get("truncated", False),
            "_display_hint": f"用 Markdown 表格向用户展示这 {result['row_count']} 行数据。" + truncated_msg,
        }, ensure_ascii=False, default=str)

    def _tool_export_csv(self, sql: str, filename: str) -> str:
        """工具：导出 CSV"""
        db = get_db_service()
        result = db.execute_query(sql, limit=10000)
        csv_content = DatabaseService.format_as_csv(result)

        return json.dumps({
            "action": "export_csv",
            "filename": f"{filename}.csv",
            "row_count": result["row_count"],
            "csv_content": csv_content,
            "_display_hint": "告知用户 CSV 文件已生成，并提供下载指引。将 CSV 内容以代码块形式展示预览（前20行）。",
        }, ensure_ascii=False)

    def _tool_search_kb(self, query: str) -> str:
        """工具：搜索知识库"""
        docs = vector_store.search(query=query, top_k=3)
        if not docs:
            return json.dumps({"message": "未找到相关知识"}, ensure_ascii=False)
        parts = []
        for i, doc in enumerate(docs, 1):
            parts.append(f"[来源{i}] {doc['source']} (相关度: {doc['score']})\n{doc['content']}")
        return "\n\n---\n\n".join(parts)

    # ==================== Agent 主循环 ====================

    async def run(
        self,
        query: str,
        history: Optional[list[ChatMessage]] = None,
        conversation_id: Optional[str] = None,
    ) -> ChatResponse:
        """运行 Agent，支持多轮工具调用"""
        import time
        start_time = time.time()

        # 构建消息
        messages = [{"role": "system", "content": AGENT_SYSTEM_PROMPT}]

        # 历史对话
        if history:
            for msg in history[-6:]:  # 最近 6 条
                messages.append({"role": msg.role, "content": msg.content})

        # 如果数据库已配置，附上 schema 概览
        if self.db_configured:
            try:
                db = get_db_service()
                tables = db.get_tables()
                tables_info = f"\n\n【当前数据库概况】\n已连接数据库，包含以下表: {', '.join(tables[:20])}" if tables else ""
                messages.append({"role": "system", "content": f"数据库已连接，可用工具查询实时数据。{tables_info}"})
            except Exception:
                pass

        messages.append({"role": "user", "content": query})

        # 选择工具集
        tools = ALL_TOOLS if self.db_configured else [RAG_TOOL]

        total_usage = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
        tool_calls_log = []
        max_iterations = 5
        iteration = 0

        while iteration < max_iterations:
            iteration += 1

            # 调用 LLM
            response = self.llm.client.chat.completions.create(
                model=self.llm.model,
                messages=messages,
                tools=tools,
                tool_choice="auto",
                temperature=0.3,
                max_tokens=2048,
            )

            choice = response.choices[0]
            if response.usage:
                for k in total_usage:
                    total_usage[k] += getattr(response.usage, k, 0) or 0

            # 如果 LLM 直接回复（无需工具）
            if choice.finish_reason == "stop" and choice.message.content:
                return self._build_response(
                    answer=choice.message.content,
                    conversation_id=conversation_id or "default",
                    model=self.llm.model,
                    usage=total_usage,
                    start_time=start_time,
                    tool_calls=tool_calls_log,
                )

            # 如果 LLM 想调用工具
            if choice.message.tool_calls:
                # 把 assistant 消息加入历史
                messages.append(choice.message)

                for tool_call in choice.message.tool_calls:
                    func_name = tool_call.function.name
                    try:
                        func_args = json.loads(tool_call.function.arguments)
                    except json.JSONDecodeError:
                        func_args = {}

                    logger.info(f"Agent 调用工具: {func_name}")
                    tool_result = self._execute_tool(func_name, func_args)
                    tool_calls_log.append({"tool": func_name, "args": func_args})

                    # 把工具结果加入历史
                    messages.append({
                        "role": "tool",
                        "tool_call_id": tool_call.id,
                        "content": tool_result,
                    })
            else:
                # 无工具调用也无文本 = 异常，返回兜底
                return self._build_response(
                    answer="抱歉，我暂时无法处理这个请求，请换个方式提问。",
                    conversation_id=conversation_id or "default",
                    model=self.llm.model,
                    usage=total_usage,
                    start_time=start_time,
                )

        # 达到最大迭代次数
        return self._build_response(
            answer="处理超时，请尝试简化问题。",
            conversation_id=conversation_id or "default",
            model=self.llm.model,
            usage=total_usage,
            start_time=start_time,
        )

    def _build_response(
        self,
        answer: str,
        conversation_id: str,
        model: str,
        usage: dict,
        start_time: float,
        tool_calls: list | None = None,
    ) -> ChatResponse:
        import time
        return ChatResponse(
            answer=answer,
            conversation_id=conversation_id,
            sources=[],
            model_used=model,
            token_usage=usage,
            response_time_ms=round((time.time() - start_time) * 1000, 2),
        )
