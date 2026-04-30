"""
Pydantic 数据模型定义
用于 API 请求/响应序列化与验证
"""

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class ERPModule(str, Enum):
    """ERP 功能模块"""
    FINANCE = "finance"           # 财务
    INVENTORY = "inventory"       # 库存
    SALES = "sales"               # 销售
    PURCHASE = "purchase"         # 采购
    HR = "hr"                     # 人力资源
    MANUFACTURING = "manufacturing"  # 生产制造
    CRM = "crm"                   # 客户关系
    GENERAL = "general"           # 通用


class ChatMessage(BaseModel):
    """聊天消息"""
    role: str = Field(..., description="消息角色: user / assistant / system")
    content: str = Field(..., description="消息内容")
    timestamp: Optional[datetime] = Field(default_factory=datetime.now)


class ChatRequest(BaseModel):
    """聊天请求"""
    query: str = Field(..., description="用户提问", min_length=1, max_length=5000)
    conversation_id: Optional[str] = Field(None, description="会话 ID，用于多轮对话")
    history: Optional[list[ChatMessage]] = Field(
        default_factory=list, description="历史对话记录"
    )
    module: Optional[ERPModule] = Field(None, description="指定 ERP 模块，缩小搜索范围")
    provider: Optional[str] = Field(None, description="LLM 提供商: mimo / openai / deepseek")
    # 前端可覆盖的凭据（不填则使用 .env 配置）
    api_key: Optional[str] = Field(None, description="API Key（前端配置）")
    api_base: Optional[str] = Field(None, description="API 地址（前端配置）")
    model: Optional[str] = Field(None, description="模型名称（前端配置）")
    stream: bool = Field(False, description="是否使用流式响应")


class SourceDocument(BaseModel):
    """检索到的参考文档"""
    content: str = Field(..., description="文档片段内容")
    source: str = Field(..., description="来源文档名称")
    score: float = Field(..., description="相似度分数 (0-1)")
    module: Optional[str] = Field(None, description="所属 ERP 模块")


class ChatResponse(BaseModel):
    """聊天响应"""
    answer: str = Field(..., description="AI 回答")
    conversation_id: str = Field(..., description="会话 ID")
    sources: list[SourceDocument] = Field(
        default_factory=list, description="参考的知识库文档"
    )
    model_used: str = Field(..., description="使用的模型名称")
    token_usage: Optional[dict] = Field(None, description="Token 用量统计")
    response_time_ms: float = Field(0.0, description="响应耗时(毫秒)")


class DocumentIngestRequest(BaseModel):
    """文档导入请求"""
    source: Optional[str] = Field(None, description="文档来源标识")
    module: Optional[ERPModule] = Field(None, description="关联的 ERP 模块")
    content: Optional[str] = Field(None, description="文本内容（直接输入）")


class HealthResponse(BaseModel):
    """健康检查响应"""
    status: str = Field("ok")
    version: str = Field("1.0.0")
    llm_provider: str = Field(...)
    llm_model: str = Field(...)
    vector_store_size: int = Field(0)
    uptime_seconds: float = Field(0.0)


# ============================================================
# Agent & 数据库相关
# ============================================================

class DBConfigRequest(BaseModel):
    """数据库配置请求"""
    db_type: str = Field("sqlite", description="数据库类型: sqlite/mysql/postgresql/sqlserver/oracle")
    host: str = Field("localhost", description="主机地址")
    port: int = Field(3306, description="端口")
    database: str = Field("", description="数据库名")
    username: str = Field("", description="用户名")
    password: str = Field("", description="密码")
    sqlite_path: str = Field("", description="SQLite 文件路径（仅 sqlite 类型）")


class DBStatusResponse(BaseModel):
    """数据库状态响应"""
    connected: bool
    db_type: str
    tables: list[str] = []
    table_count: int = 0


class AgentChatRequest(ChatRequest):
    """Agent 聊天请求（继承 ChatRequest，增加 agent 模式标志）"""
    use_agent: bool = Field(True, description="是否启用 Agent 工具调用模式")
    db_config: Optional[DBConfigRequest] = Field(None, description="数据库配置（前端传入）")


class SkillGenerateRequest(BaseModel):
    """Skill 生成请求（不需要 query 字段）"""
    provider: Optional[str] = Field(None, description="LLM 提供商")
    api_key: Optional[str] = Field(None, description="API Key")
    api_base: Optional[str] = Field(None, description="API 地址")
    model: Optional[str] = Field(None, description="模型名称")
