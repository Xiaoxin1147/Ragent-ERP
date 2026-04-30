"""
ERP 业务服务
处理 ERP 知识库文档的导入和管理
"""

import os
import uuid
from pathlib import Path
from typing import Optional

from langchain_text_splitters import RecursiveCharacterTextSplitter
from loguru import logger

from backend.core.vector_store import vector_store
from backend.models.schemas import ERPModule


class ERPService:
    """ERP 知识库管理服务"""

    # 支持的文档格式
    SUPPORTED_FORMATS = {".txt", ".md", ".pdf", ".docx"}

    def __init__(self):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=500,
            chunk_overlap=50,
            separators=["\n\n", "\n", "。", "！", "？", "，", " ", ""],
        )

    def import_text(
        self,
        content: str,
        source: str = "manual_input",
        module: str = "general",
    ) -> int:
        """导入文本内容到知识库

        Args:
            content: 文本内容
            source: 来源标识
            module: ERP 模块

        Returns:
            导入的文档块数量
        """
        chunks = self.text_splitter.split_text(content)
        metadatas = [
            {"source": source, "module": module, "chunk_index": i}
            for i in range(len(chunks))
        ]
        ids = vector_store.add_documents(chunks, metadatas)
        logger.info(f"已从 '{source}' 导入 {len(ids)} 个文档块")
        return len(ids)

    def import_file(self, file_path: str, module: str = "general") -> int:
        """导入文件到知识库

        Args:
            file_path: 文件路径
            module: ERP 模块

        Returns:
            导入的文档块数量
        """
        file_path = Path(file_path)
        if not file_path.exists():
            raise FileNotFoundError(f"文件不存在: {file_path}")

        ext = file_path.suffix.lower()
        if ext not in self.SUPPORTED_FORMATS:
            raise ValueError(f"不支持的文件格式: {ext}，支持: {self.SUPPORTED_FORMATS}")

        # 根据文件类型读取内容
        if ext == ".txt":
            content = file_path.read_text(encoding="utf-8")
        elif ext == ".md":
            content = file_path.read_text(encoding="utf-8")
        elif ext == ".pdf":
            from langchain_community.document_loaders import PyPDFLoader
            loader = PyPDFLoader(str(file_path))
            docs = loader.load()
            content = "\n\n".join([d.page_content for d in docs])
        elif ext == ".docx":
            from langchain_community.document_loaders import Docx2txtLoader
            loader = Docx2txtLoader(str(file_path))
            docs = loader.load()
            content = "\n\n".join([d.page_content for d in docs])
        else:
            content = ""

        return self.import_text(
            content=content,
            source=file_path.name,
            module=module,
        )

    def import_directory(self, dir_path: str, module: str = "general") -> dict:
        """批量导入目录下的所有文档

        Args:
            dir_path: 目录路径
            module: 默认 ERP 模块

        Returns:
            {"total_files": N, "total_chunks": M, "errors": [...]}
        """
        dir_path = Path(dir_path)
        total_chunks = 0
        errors = []

        for ext in self.SUPPORTED_FORMATS:
            for file_path in dir_path.glob(f"**/*{ext}"):
                try:
                    chunks = self.import_file(
                        str(file_path),
                        module=module,
                    )
                    total_chunks += chunks
                except Exception as e:
                    errors.append({"file": str(file_path), "error": str(e)})

        return {
            "total_files": sum(
                1 for ext in self.SUPPORTED_FORMATS
                for _ in dir_path.glob(f"**/*{ext}")
            ),
            "total_chunks": total_chunks,
            "errors": errors,
        }

    def get_stats(self) -> dict:
        """获取知识库统计信息"""
        return vector_store.get_stats()

    def clear_knowledge_base(self):
        """清空知识库"""
        vector_store.clear()


# 全局 ERP 服务实例
erp_service = ERPService()
