"""
RAG (检索增强生成) 服务
核心问答流程：用户提问 → 知识库检索 → 构建 Prompt → LLM 生成
"""

from datetime import datetime
from typing import AsyncIterator, Optional

from loguru import logger

from backend.config import settings
from backend.core.vector_store import vector_store
from backend.models.schemas import ChatMessage, ChatResponse, SourceDocument
from backend.services.llm_service import LLMService

# 系统 Prompt 模板
SYSTEM_PROMPT = """你是一个专业的 ERP（企业资源计划）系统智能客服助手，名字叫「小Ｅ」。

【你的职责】
1. 回答用户关于 ERP 系统的操作问题、功能咨询和故障排查
2. 基于知识库提供准确、专业的解答
3. 当知识库信息不足时，诚实告知并给出建议

【核心能力】
- 熟悉财务、采购、销售、库存、生产、人力资源等 ERP 模块
- 能解释业务流程和系统操作步骤
- 能用通俗语言解释专业概念

【回答规范】
- 优先使用下方「参考知识库」的内容回答
- 回答要结构化，关键步骤用编号列出
- 涉及具体操作时，给出明确的操作路径（如：财务管理 > 凭证管理 > 新增凭证）
- 如果用户问题不清晰，主动追问澄清
- 回答末尾可适当加上友好的表情符号 😊

【注意事项】
- 不要编造知识库中没有的功能或操作
- 涉及财务数据等敏感信息时，提醒用户注意权限和数据安全
- 如果遇到无法解决的问题，建议用户联系系统管理员"""

# 带 RAG 上下文的 Prompt 模板
RAG_PROMPT_TEMPLATE = """{system_prompt}

【参考知识库】
以下是与你当前问题相关的 ERP 知识库内容：
{context}

【对话历史】
{history}

【用户当前提问】
{query}

请基于以上信息给出专业的回答："""


class RAGService:
    """RAG 问答服务"""

    def __init__(
        self,
        provider: str | None = None,
        api_key: str | None = None,
        api_base: str | None = None,
        model: str | None = None,
    ):
        self.llm = LLMService(
            provider=provider,
            api_key=api_key,
            api_base=api_base,
            model=model,
        )
        self.provider = provider or settings.DEFAULT_LLM_PROVIDER

    async def answer(
        self,
        query: str,
        history: Optional[list[ChatMessage]] = None,
        conversation_id: Optional[str] = None,
        module: Optional[str] = None,
    ) -> ChatResponse:
        """回答问题（非流式）

        Args:
            query: 用户提问
            history: 历史对话
            conversation_id: 会话 ID
            module: 指定的 ERP 模块

        Returns:
            ChatResponse
        """
        import time
        start_time = time.time()

        # 1. 知识库检索
        where = {"module": module} if module else None
        docs = vector_store.search(
            query=query,
            top_k=settings.RAG_TOP_K,
            where=where,
        )
        logger.info(f"检索到 {len(docs)} 条相关文档")

        # 2. 构建上下文
        context = self._build_context(docs) if docs else "暂无相关参考文档。"

        # 3. 构建消息
        history_text = self._format_history(history)
        prompt = RAG_PROMPT_TEMPLATE.format(
            system_prompt=SYSTEM_PROMPT,
            context=context,
            history=history_text,
            query=query,
        )

        messages = [{"role": "user", "content": prompt}]

        # 4. 调用 LLM
        content, usage = self.llm.chat(
            messages=messages,
            temperature=0.7,
            max_tokens=2048,
            stream=False,
        )

        # 5. 构建响应
        response_time = (time.time() - start_time) * 1000
        sources = [
            SourceDocument(
                content=doc["content"][:200],
                source=doc["source"],
                score=doc["score"],
                module=doc.get("module"),
            )
            for doc in docs
        ]

        return ChatResponse(
            answer=content,
            conversation_id=conversation_id or "default",
            sources=sources,
            model_used=self.llm.model,
            token_usage=usage,
            response_time_ms=round(response_time, 2),
        )

    async def answer_stream(
        self,
        query: str,
        history: Optional[list[ChatMessage]] = None,
        conversation_id: Optional[str] = None,
        module: Optional[str] = None,
    ) -> AsyncIterator[str]:
        """流式回答问题"""
        import time
        start_time = time.time()

        # 1. 知识库检索
        where = {"module": module} if module else None
        docs = vector_store.search(
            query=query,
            top_k=settings.RAG_TOP_K,
            where=where,
        )

        # 2. 构建上下文
        context = self._build_context(docs) if docs else "暂无相关参考文档。"
        history_text = self._format_history(history)
        prompt = RAG_PROMPT_TEMPLATE.format(
            system_prompt=SYSTEM_PROMPT,
            context=context,
            history=history_text,
            query=query,
        )

        messages = [{"role": "user", "content": prompt}]

        # 3. 流式调用 LLM
        stream = self.llm.chat(messages=messages, stream=True)
        for chunk in stream:
            yield chunk

    def _build_context(self, docs: list[dict]) -> str:
        """将检索到的文档构建为上下文字符串"""
        context_parts = []
        for i, doc in enumerate(docs, 1):
            part = (
                f"【文档{i}】来源: {doc['source']} | "
                f"模块: {doc.get('module', '通用')} | "
                f"相关度: {doc['score']}\n"
                f"{doc['content']}"
            )
            context_parts.append(part)
        return "\n\n---\n\n".join(context_parts)

    def _format_history(self, history: Optional[list[ChatMessage]]) -> str:
        """格式化对话历史"""
        if not history:
            return "（无历史对话）"

        recent = history[-settings.MAX_HISTORY_LENGTH:]
        parts = []
        for msg in recent:
            role_label = "用户" if msg.role == "user" else "助手"
            parts.append(f"{role_label}: {msg.content}")

        return "\n".join(parts)


# RAG 服务由路由按请求创建（支持不同用户不同 Key）
