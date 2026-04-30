"""
API 路由定义
"""

import uuid
import time
from io import BytesIO
from typing import Optional

from fastapi import APIRouter, File, HTTPException, Query, UploadFile, Form
from fastapi.responses import StreamingResponse
from loguru import logger

from backend.config import settings
from backend.models.schemas import (
    ChatRequest,
    ChatResponse,
    DocumentIngestRequest,
    HealthResponse,
    ERPModule,
    SourceDocument,
)
from backend.services.rag_service import RAGService
from backend.services.erp_service import erp_service

router = APIRouter(prefix="/api/v1", tags=["ERP AI Assistant"])

# 服务启动时间
START_TIME = time.time()


# ============================
# 健康检查
# ============================

@router.get("/health", response_model=HealthResponse)
async def health_check():
    """服务健康检查"""
    stats = erp_service.get_stats()
    return HealthResponse(
        status="ok",
        version="1.0.0",
        llm_provider=settings.DEFAULT_LLM_PROVIDER,
        llm_model=settings.MIMO_MODEL,
        vector_store_size=stats["total_documents"],
        uptime_seconds=round(time.time() - START_TIME, 2),
    )


# ============================
# 聊天问答
# ============================

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """AI 问答接口（非流式）

    发送用户问题，获取 AI 回答及相关参考文档。
    """
    try:
        conversation_id = request.conversation_id or str(uuid.uuid4())

        # 根据请求参数创建 RAG 服务（前端可覆盖 api_key/api_base/model）
        from backend.services.rag_service import RAGService
        current_rag = RAGService(
            provider=request.provider or settings.DEFAULT_LLM_PROVIDER,
            api_key=request.api_key,
            api_base=request.api_base,
            model=request.model,
        )

        response = await current_rag.answer(
            query=request.query,
            history=request.history,
            conversation_id=conversation_id,
            module=request.module.value if request.module else None,
        )

        response.conversation_id = conversation_id
        return response

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"问答出错: {e}")
        raise HTTPException(status_code=500, detail=f"服务内部错误: {str(e)}")


@router.post("/chat/stream")
async def chat_stream(request: ChatRequest):
    """AI 问答接口（流式）"""
    from backend.services.rag_service import RAGService
    current_rag = RAGService(
        provider=request.provider or settings.DEFAULT_LLM_PROVIDER,
        api_key=request.api_key,
        api_base=request.api_base,
        model=request.model,
    )
    conversation_id = request.conversation_id or str(uuid.uuid4())

    async def generate():
        try:
            async for chunk in current_rag.answer_stream(
                query=request.query,
                history=request.history,
                conversation_id=conversation_id,
                module=request.module.value if request.module else None,
            ):
                yield f"data: {chunk}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e:
            yield f"data: [ERROR] {str(e)}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Conversation-ID": conversation_id,
        },
    )


# ============================
# 知识库管理
# ============================

@router.post("/knowledge/ingest")
async def ingest_text(request: DocumentIngestRequest):
    """导入文本到知识库"""
    if not request.content:
        raise HTTPException(status_code=400, detail="内容不能为空")

    try:
        count = erp_service.import_text(
            content=request.content,
            source=request.source or "api_input",
            module=request.module.value if request.module else "general",
        )
        return {"status": "success", "chunks_added": count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/knowledge/upload")
async def upload_file(
    file: UploadFile = File(...),
    module: str = Form("general"),
):
    """上传文件到知识库"""
    # 保存临时文件
    content = await file.read()
    tmp_path = f"/tmp/{uuid.uuid4()}_{file.filename}"

    try:
        with open(tmp_path, "wb") as f:
            f.write(content)

        count = erp_service.import_file(tmp_path, module=module)

        # 清理临时文件
        import os
        os.remove(tmp_path)

        return {
            "status": "success",
            "filename": file.filename,
            "chunks_added": count,
            "module": module,
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/knowledge/stats")
async def knowledge_stats():
    """获取知识库统计信息"""
    return erp_service.get_stats()


@router.delete("/knowledge/clear")
async def clear_knowledge():
    """清空知识库"""
    erp_service.clear_knowledge_base()
    return {"status": "success", "message": "知识库已清空"}


# ============================
# LLM 提供商切换
# ============================

@router.get("/providers")
async def list_providers():
    """列出可用的 LLM 提供商"""
    return {
        "providers": ["mimo", "openai", "deepseek"],
        "default": settings.DEFAULT_LLM_PROVIDER,
        "current_model": settings.MIMO_MODEL,
    }


@router.post("/providers/switch")
async def switch_provider(provider: str = Query(..., description="LLM 提供商: mimo, openai, deepseek")):
    """切换 LLM 提供商"""
    valid_providers = ["mimo", "openai", "deepseek"]
    if provider not in valid_providers:
        raise HTTPException(
            status_code=400,
            detail=f"不支持的提供商，可选: {valid_providers}",
        )
    # 测试新连接
    from backend.services.llm_service import LLMService
    try:
        new_llm = LLMService(provider=provider)
        if not new_llm.test_connection():
            raise HTTPException(status_code=503, detail=f"{provider} 连接测试失败")
        return {"status": "success", "provider": provider, "model": new_llm.model}
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))


# ============================
# ERP 模块信息
# ============================

@router.get("/modules")
async def list_modules():
    """列出 ERP 模块信息"""
    return {
        "modules": [
            {"id": m.value, "name": {
                "finance": "财务管理",
                "inventory": "库存管理",
                "sales": "销售管理",
                "purchase": "采购管理",
                "hr": "人力资源",
                "manufacturing": "生产制造",
                "crm": "客户关系",
                "general": "通用",
            }.get(m.value, m.value)}
            for m in ERPModule
        ]
    }
