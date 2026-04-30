"""
向量数据库服务
基于 ChromaDB 实现文档存储与相似度检索

采用手动 Embedding 模式：我们自己计算向量，ChromaDB 只负责存储和搜索。
这样可以用 TF-IDF 等任意嵌入方式，无需依赖 sentence-transformers。
"""

import uuid
from pathlib import Path
from typing import Optional

import chromadb
from chromadb.config import Settings as ChromaSettings
from loguru import logger

from backend.config import settings


class VectorStore:
    """向量数据库管理"""

    def __init__(self):
        self.store_path = Path(settings.VECTOR_STORE_PATH)
        self.store_path.mkdir(parents=True, exist_ok=True)

        self._client = chromadb.PersistentClient(
            path=str(self.store_path),
            settings=ChromaSettings(anonymized_telemetry=False),
        )
        self._collection_name = "erp_knowledge"
        self._embedding_service = None  # 延迟初始化

    @property
    def embedding_service(self):
        """延迟加载 Embedding 服务"""
        if self._embedding_service is None:
            from backend.core.embeddings import EmbeddingService
            self._embedding_service = EmbeddingService.get_instance()
        return self._embedding_service

    @property
    def collection(self):
        """获取或创建知识库集合"""
        return self._client.get_or_create_collection(
            name=self._collection_name,
            metadata={"description": "ERP 知识库"},
        )

    def add_documents(
        self,
        documents: list[str],
        metadatas: Optional[list[dict]] = None,
        ids: Optional[list[str]] = None,
    ) -> list[str]:
        """添加文档到向量库

        Args:
            documents: 文档文本列表
            metadatas: 元数据列表 (source, module 等)
            ids: 文档 ID 列表（可选，自动生成）

        Returns:
            添加的文档 ID 列表
        """
        if not ids:
            ids = [str(uuid.uuid4()) for _ in documents]

        if not metadatas:
            metadatas = [{} for _ in documents]

        # 手动计算向量
        embeddings = self.embedding_service.embed_documents(documents)

        self.collection.add(
            documents=documents,
            embeddings=embeddings,
            metadatas=metadatas,
            ids=ids,
        )
        logger.info(f"已添加 {len(documents)} 条文档到知识库")
        return ids

    def search(
        self,
        query: str,
        top_k: int = 5,
        where: Optional[dict] = None,
        threshold: Optional[float] = None,
    ) -> list[dict]:
        """语义搜索相似文档

        Args:
            query: 查询文本
            top_k: 返回结果数量
            where: 过滤条件 (ChromaDB 语法)
            threshold: 相似度阈值

        Returns:
            [{"content": "...", "source": "...", "score": 0.95, "module": "..."}, ...]
        """
        if threshold is None:
            threshold = settings.RAG_SIMILARITY_THRESHOLD

        # 手动计算查询向量
        query_embedding = self.embedding_service.embed_query(query)

        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k,
            where=where,
        )

        documents = []
        if results and results["documents"] and results["documents"][0]:
            for i, doc in enumerate(results["documents"][0]):
                similarity = 1.0 - results["distances"][0][i]  # 距离转相似度
                if similarity >= threshold:
                    metadata = results["metadatas"][0][i] if results["metadatas"] else {}
                    documents.append(
                        {
                            "content": doc,
                            "source": metadata.get("source", "未知来源"),
                            "module": metadata.get("module", "general"),
                            "score": round(similarity, 4),
                        }
                    )

        return documents

    def get_stats(self) -> dict:
        """获取知识库统计"""
        count = self.collection.count()
        return {
            "total_documents": count,
            "collection_name": self._collection_name,
            "store_path": str(self.store_path),
        }

    def clear(self):
        """清空知识库"""
        self._client.delete_collection(self._collection_name)
        # 清除 TF-IDF 缓存
        cache_path = Path(self.store_path).parent / "tfidf_cache.pkl"
        if cache_path.exists():
            cache_path.unlink()
        logger.warning("知识库已清空")


# 全局向量存储实例
vector_store = VectorStore()
