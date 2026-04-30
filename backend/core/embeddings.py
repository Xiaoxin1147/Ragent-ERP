"""
向量嵌入服务
支持本地 sentence-transformers 模型和 OpenAI 兼容 API
"""

import os
from pathlib import Path
from typing import Optional

from langchain_community.embeddings import OpenAIEmbeddings
from langchain_community.embeddings import HuggingFaceEmbeddings

from backend.config import settings


class EmbeddingService:
    """嵌入向量服务"""

    _instance: Optional["EmbeddingService"] = None

    def __init__(self):
        self.provider = settings.EMBEDDING_PROVIDER
        self.model_name = settings.EMBEDDING_MODEL
        self._embedder = None
        self._init_embedder()

    def _init_embedder(self):
        """初始化嵌入模型"""
        if self.provider == "sentence-transformers":
            # 使用本地模型 (首次运行会自动下载)
            self._embedder = HuggingFaceEmbeddings(
                model_name=self.model_name,
                model_kwargs={"device": "cpu"},
                encode_kwargs={"normalize_embeddings": True},
            )
        elif self.provider == "openai":
            # 使用 OpenAI 兼容 API (MiMo 等也可以)
            self._embedder = OpenAIEmbeddings(
                model="text-embedding-ada-002",
                openai_api_key=settings.OPENAI_API_KEY,
                openai_api_base=settings.OPENAI_API_BASE,
            )
        else:
            raise ValueError(f"不支持的 Embedding 提供商: {self.provider}")

    @classmethod
    def get_instance(cls) -> "EmbeddingService":
        """获取单例实例"""
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    @property
    def embedder(self):
        """获取嵌入器"""
        return self._embedder

    def embed_query(self, text: str) -> list[float]:
        """对单条文本进行嵌入"""
        return self.embedder.embed_query(text)

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        """对多条文本进行嵌入"""
        return self.embedder.embed_documents(texts)
