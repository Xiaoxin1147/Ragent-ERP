"""
向量嵌入服务
支持多种 Embedding 提供商：
  - tfidf: 本地 TF-IDF（无需下载，开箱即用，适合离线环境）
  - sentence-transformers: HuggingFace 模型（语义理解好，需下载）
  - openai: OpenAI 兼容 API（需网络和 API Key）

默认使用 tfidf 模式，确保在没有网络的环境下也能正常运行。
"""

import os
import pickle
from pathlib import Path
from typing import Optional

from langchain_community.embeddings import OpenAIEmbeddings
from loguru import logger

from backend.config import settings

# HuggingFace 镜像
if not os.getenv("HF_ENDPOINT"):
    os.environ["HF_ENDPOINT"] = "https://hf-mirror.com"


class TFIDFEmbeddings:
    """基于 scikit-learn TF-IDF 的本地嵌入（无需下载任何模型）

    优势：
    - 纯本地运行，零网络依赖
    - 首次拟合后自动缓存，后续即时加载
    - 适合中文文本
    """

    def __init__(self, cache_path: str | None = None):
        from sklearn.feature_extraction.text import TfidfVectorizer

        self.cache_path = cache_path or str(
            Path(__file__).parent.parent / "data" / "tfidf_cache.pkl"
        )
        self._vectorizer: TfidfVectorizer | None = None
        self._fitted = False
        self._load_cache()

    def _load_cache(self):
        """尝试加载缓存的向量器"""
        if os.path.exists(self.cache_path):
            try:
                with open(self.cache_path, "rb") as f:
                    self._vectorizer = pickle.load(f)
                self._fitted = True
                logger.info(f"已加载 TF-IDF 缓存 ({self.cache_path})")
            except Exception:
                self._vectorizer = None

    def _save_cache(self):
        """保存向量器到缓存"""
        try:
            with open(self.cache_path, "wb") as f:
                pickle.dump(self._vectorizer, f)
            logger.info(f"TF-IDF 缓存已保存 ({self.cache_path})")
        except Exception as e:
            logger.warning(f"缓存保存失败: {e}")

    def _get_vectorizer(self, dim: int = 384) -> "TfidfVectorizer":
        """获取或创建 TF-IDF 向量器"""
        from sklearn.feature_extraction.text import TfidfVectorizer

        if self._vectorizer is None:
            self._vectorizer = TfidfVectorizer(
                max_features=dim,
                analyzer="char_wb",
                ngram_range=(2, 4),
                lowercase=True,
            )
        return self._vectorizer

    def fit(self, texts: list[str]):
        """在文档集上拟合向量器"""
        vectorizer = self._get_vectorizer()
        vectorizer.fit(texts)
        self._fitted = True
        self._save_cache()
        logger.info(f"TF-IDF 已拟合 {len(texts)} 个文档，词汇量: {len(vectorizer.vocabulary_)}")

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        """批量嵌入文档"""
        vectorizer = self._get_vectorizer()
        if not self._fitted:
            vectorizer.fit(texts)
            self._fitted = True
            self._save_cache()

        # 转换为密集向量并截断/填充到固定维度
        vectors = vectorizer.transform(texts).toarray()
        dim = vectorizer.max_features
        result = []
        for vec in vectors:
            v = vec.tolist()
            # 填充到固定维度
            if len(v) < dim:
                v.extend([0.0] * (dim - len(v)))
            # 归一化
            norm = sum(x * x for x in v) ** 0.5
            if norm > 0:
                v = [x / norm for x in v]
            result.append(v)
        return result

    def embed_query(self, text: str) -> list[float]:
        """嵌入单条查询"""
        return self.embed_documents([text])[0]


class EmbeddingService:
    """嵌入向量服务（统一接口）"""

    _instance: Optional["EmbeddingService"] = None

    def __init__(self):
        self.provider = settings.EMBEDDING_PROVIDER
        self.model_name = settings.EMBEDDING_MODEL
        self._embedder = None
        self._init_embedder()

    def _init_embedder(self):
        """初始化嵌入模型"""
        if self.provider == "tfidf":
            # 本地 TF-IDF，零依赖，即时可用
            logger.info("使用本地 TF-IDF 嵌入（无需下载模型）")
            self._embedder = TFIDFEmbeddings()

        elif self.provider == "sentence-transformers":
            # HuggingFace 模型（需要下载）
            try:
                from langchain_huggingface import HuggingFaceEmbeddings
                self._embedder = HuggingFaceEmbeddings(
                    model_name=self.model_name,
                    model_kwargs={"device": "cpu"},
                    encode_kwargs={"normalize_embeddings": True},
                )
                logger.info(f"已加载 HuggingFace 模型: {self.model_name}")
            except Exception as e:
                logger.warning(f"无法加载 HuggingFace 模型: {e}")
                logger.info("回退到 TF-IDF 嵌入模式")
                self.provider = "tfidf"
                self._embedder = TFIDFEmbeddings()

        elif self.provider == "openai":
            # OpenAI 兼容 API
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
