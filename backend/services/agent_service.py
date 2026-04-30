"""
AI Agent 服务
基于 Function Calling 实现数据库查询、看板展示、数据导出等工具调用
优先读取 db_schema_skill.md 中的表结构，找不到时再扫描数据库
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
from backend.services.skill_parser import (
    parse_skill_file,
    get_skill_schema_text,
    get_skill_table_schema,
    get_skill_tables,
)


def _load_query_guide() -> str:
    """加载数据库查询指南 skill"""
    from pathlib import Path
    guide_path = Path(__file__).parent.parent / "data" / "db_query_guide.md"
    if guide_path.exists():
        return guide_path.read_text(encoding="utf-8")
    return ""


# ============================================================
# Agent System Prompt
# ============================================================

AGENT_SYSTEM_PROMPT = """你是小Ｅ，一个专业的 ERP 智能助手，具备直接查询数据库的能力。

【你的能力】
1. 理解用户的自然语言需求
2. 查询 ERP 知识库获取操作指导
3. **直接查询数据库**获取实时数据
4. 将查询结果以表格、看板等形式呈现
5. 导出数据为 CSV 格式供下载

【数据库表名规则 — 非常重要！】
这个 ERP 系统使用前缀区分业务模块：
- s_* 表 = 销售管理（销售订单: s_deputesale, s_order 等）
- p_* 表 = 采购管理（采购订单: p_order 等）
- i_* 表 = 库存管理（入库/出库/调拨/盘点等）
- a_* 表 = 收付款管理（收款: a_charge, 付款: a_pay 等）
- ac_* 表 = 财务会计（科目/凭证/余额等）
- crm_* 表 = 客户关系（客户资料/跟进等）
- c_* 表 = 考勤管理（出勤/请假等）
- hr_* 表 = 人力资源（员工档案等）
- b_* 表 = 费用报销
- mnf_* 表 = 生产制造

⚠️ 查询前一定先查看 Schema 确定准确的表名和字段名，不要猜测！

【数据库表结构】
系统已内置完整的数据库 Schema（见下方），包含所有表和字段的中文说明。

{skill_schema}

【SQL 编写规范】
- 只写 SELECT 查询
- ⚠️ 日期必须用 'yyyy-mm-dd' 格式: 用户说"3月"→ WHERE billdate >= '2026-03-01' AND billdate < '2026-04-01'
- Schema 中已列出所有字段，无需查询 information_schema
- 直接查业务表，不要先检查是否有数据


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
    """AI Agent service with tool calling support"""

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
        """工具：获取数据库结构（优先从 Skill 读取，找不到时扫描 DB）"""
        # 1. 先尝试从 skill 获取
        schema = parse_skill_file()
        if schema:
            skill_text = get_skill_schema_text(max_tables=80)
            # 2. 再尝试从 DB 补充 skill 中没有的表
            try:
                db = get_db_service()
                if db.is_connected():
                    skill_tables = set(get_skill_tables())
                    db_tables = set(db.get_tables())
                    missing = db_tables - skill_tables
                    if missing:
                        extra_lines = ["\n## 以下表在 Skill 中未定义，来自数据库实时扫描:\n"]
                        for t in sorted(missing)[:30]:
                            cols = db.get_table_schema(t)
                            fields_str = ", ".join(f"{c['column']}({c['type']})" for c in cols)
                            extra_lines.append(f"- **{t}** ({len(cols)}字段): {fields_str}")
                        skill_text += "\n".join(extra_lines)
            except Exception as e:
                logger.debug(f"DB schema 补充失败: {e}")

            return skill_text

        # 3. Skill 为空，直接扫描 DB
        try:
            db = get_db_service()
            full = db.get_full_schema()
            if not full:
                return json.dumps({"message": "数据库和 Skill 中均无表结构信息"}, ensure_ascii=False)
            lines = ["数据库实时扫描结果：\n"]
            for table, cols in full.items():
                lines.append(f"## {table}")
                lines.append("| 字段 | 类型 | 可为空 | 主键 |")
                lines.append("|------|------|--------|------|")
                for c in cols:
                    pk = "是" if c["pk"] else "否"
                    nullable = "是" if c["nullable"] else "否"
                    lines.append(f"| {c['column']} | {c['type']} | {nullable} | {pk} |")
                lines.append("")
            return "\n".join(lines)
        except Exception as e:
            return json.dumps({"error": f"无法获取数据库结构: {str(e)}"}, ensure_ascii=False)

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

        # 加载 skill schema + 查询指南
        skill_text = get_skill_schema_text(max_tables=80)
        query_guide = _load_query_guide()

        # 构建系统 prompt
        system_prompt = AGENT_SYSTEM_PROMPT.format(skill_schema=skill_text)

        # 追加上下文
        messages = [{"role": "system", "content": system_prompt}]
        if query_guide:
            messages.append({"role": "system", "content": query_guide})

        # 历史对话
        if history:
            for msg in history[-6:]:
                messages.append({"role": msg.role, "content": msg.content})

        # 数据库状态提示
        if self.db_configured:
            try:
                db = get_db_service()
                live_tables = db.get_tables()
                # 找出 skill 里没有的表
                new_tables = [t for t in live_tables if t not in skill_tables]
                if new_tables:
                    hint = f"\n\n⚠️ 数据库中还有 {len(new_tables)} 个表未在 Skill 中定义，如需使用请调用 get_database_schema 查看: {', '.join(new_tables[:10])}"
                    if len(new_tables) > 10:
                        hint += f" ... 等"
                    messages.append({"role": "system", "content": f"数据库已连接。{hint}"})
                else:
                    messages.append({"role": "system", "content": "数据库已连接。所有表结构已在 Skill 中定义，可直接编写 SQL。"})
            except Exception:
                pass

        messages.append({"role": "user", "content": query})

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
