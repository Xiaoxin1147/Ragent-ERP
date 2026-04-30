"""
ERP AI Assistant 配置管理
支持从环境变量和 .env 文件加载配置
"""

import os
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# 加载 .env 文件
env_path = Path(__file__).parent.parent / ".env"
load_dotenv(env_path)


class Settings(BaseSettings):
    """应用配置"""

    # ---- 服务配置 ----
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    DEBUG: bool = os.getenv("DEBUG", "true").lower() == "true"
    PROJECT_NAME: str = "ERP 智能问答助手"

    # ---- MiMo API (小米) ----
    MIMO_API_KEY: str = os.getenv("MIMO_API_KEY", "")
    MIMO_API_BASE: str = os.getenv("MIMO_API_BASE", "https://api.xiaomimimo.com/v1")
    MIMO_MODEL: str = os.getenv("MIMO_MODEL", "mimo-v2.5-pro")

    # ---- OpenAI API ----
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    OPENAI_API_BASE: str = os.getenv("OPENAI_API_BASE", "https://api.openai.com/v1")
    OPENAI_MODEL: str = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

    # ---- DeepSeek API ----
    DEEPSEEK_API_KEY: str = os.getenv("DEEPSEEK_API_KEY", "")
    DEEPSEEK_API_BASE: str = os.getenv("DEEPSEEK_API_BASE", "https://api.deepseek.com/v1")
    DEEPSEEK_MODEL: str = os.getenv("DEEPSEEK_MODEL", "deepseek-chat")

    # ---- LLM 提供商 ----
    DEFAULT_LLM_PROVIDER: Literal["mimo", "openai", "deepseek"] = os.getenv(
        "DEFAULT_LLM_PROVIDER", "mimo"
    )

    # ---- Embedding ----
    EMBEDDING_PROVIDER: str = os.getenv("EMBEDDING_PROVIDER", "sentence-transformers")
    EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2")

    # ---- 向量数据库 ----
    VECTOR_STORE_PATH: str = os.getenv(
        "VECTOR_STORE_PATH",
        str(Path(__file__).parent / "data" / "chroma_db"),
    )

    # ---- RAG 配置 ----
    RAG_TOP_K: int = int(os.getenv("RAG_TOP_K", "5"))
    RAG_SIMILARITY_THRESHOLD: float = float(
        os.getenv("RAG_SIMILARITY_THRESHOLD", "0.7")
    )

    # ---- 对话历史 ----
    MAX_HISTORY_LENGTH: int = int(os.getenv("MAX_HISTORY_LENGTH", "10"))

    # ---- 静态文件目录 ----
    STATIC_DIR: str = str(Path(__file__).parent.parent / "frontend")

    class Config:
        env_file = str(env_path)
        extra = "allow"


# 全局配置实例
settings = Settings()


def get_llm_config(provider: str | None = None) -> dict:
    """获取指定 LLM 提供商的配置"""
    provider = provider or settings.DEFAULT_LLM_PROVIDER

    configs = {
        "mimo": {
            "api_key": settings.MIMO_API_KEY,
            "api_base": settings.MIMO_API_BASE,
            "model": settings.MIMO_MODEL,
        },
        "openai": {
            "api_key": settings.OPENAI_API_KEY,
            "api_base": settings.OPENAI_API_BASE,
            "model": settings.OPENAI_MODEL,
        },
        "deepseek": {
            "api_key": settings.DEEPSEEK_API_KEY,
            "api_base": settings.DEEPSEEK_API_BASE,
            "model": settings.DEEPSEEK_MODEL,
        },
    }

    if provider not in configs:
        raise ValueError(f"不支持的 LLM 提供商: {provider}，可选: {list(configs.keys())}")

    cfg = configs[provider]
    if not cfg["api_key"]:
        raise ValueError(
            f"{provider} API Key 未设置，请在 .env 文件中配置 "
            f"{provider.upper()}_API_KEY"
        )

    return cfg
