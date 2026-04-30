"""
ERP 智能问答助手 — 主入口
FastAPI 应用启动文件

启动方式:
    python -m backend.main
    或
    uvicorn backend.main:app --reload
"""

import sys
from pathlib import Path

# 将项目根目录添加到 Python 路径
sys.path.insert(0, str(Path(__file__).parent.parent))

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from loguru import logger

from backend.config import settings
from backend.api.routes import router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """应用生命周期管理"""
    logger.info(f"🚀 {settings.PROJECT_NAME} 启动中...")
    logger.info(f"   LLM 提供商: {settings.DEFAULT_LLM_PROVIDER}")
    logger.info(f"   模型: {settings.MIMO_MODEL}")
    logger.info(f"   向量数据库: {settings.VECTOR_STORE_PATH}")

    # 启动时自动导入 ERP 知识库
    _auto_ingest_knowledge()

    yield

    logger.info("👋 服务关闭")


def _auto_ingest_knowledge():
    """启动时自动导入内置 ERP 知识库"""
    knowledge_dir = Path(__file__).parent / "data" / "erp_knowledge"
    if not knowledge_dir.exists():
        logger.warning(f"知识库目录不存在: {knowledge_dir}")
        return

    from backend.services.erp_service import erp_service

    try:
        result = erp_service.import_directory(str(knowledge_dir), module="general")
        logger.info(f"自动导入知识库完成: {result['total_chunks']} 个文档块")
        if result["errors"]:
            logger.warning(f"导入错误: {result['errors']}")
    except Exception as e:
        logger.error(f"自动导入知识库失败: {e}")


# 创建 FastAPI 应用
app = FastAPI(
    title=settings.PROJECT_NAME,
    description="基于 RAG 技术的 ERP 系统智能问答客服，支持 MiMo / OpenAI / DeepSeek 多模型切换",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS 中间件
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(router)

# 挂载前端静态文件
static_dir = Path(settings.STATIC_DIR)
if static_dir.exists():
    app.mount("/", StaticFiles(directory=str(static_dir), html=True), name="frontend")


@app.get("/api")
async def api_info():
    """API 信息"""
    return {
        "name": settings.PROJECT_NAME,
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "backend.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
    )
