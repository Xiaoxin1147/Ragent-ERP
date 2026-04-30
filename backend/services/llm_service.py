"""
LLM 大模型服务
支持 MiMo / OpenAI / DeepSeek 多提供商切换
"""

from loguru import logger
from openai import OpenAI

from backend.config import settings, get_llm_config


class LLMService:
    """大模型调用服务（延迟初始化客户端）"""

    def __init__(self, provider: str | None = None):
        """初始化 LLM 服务

        Args:
            provider: LLM 提供商，默认从配置读取
        """
        self.provider = provider or settings.DEFAULT_LLM_PROVIDER
        self.config = get_llm_config(self.provider)
        self.model = self.config["model"]
        self._client = None  # 延迟初始化
        logger.info(f"LLM 服务就绪: provider={self.provider}, model={self.model}")

    @property
    def client(self) -> OpenAI:
        """延迟创建 OpenAI 客户端"""
        if self._client is None:
            self._client = OpenAI(
                api_key=self.config["api_key"],
                base_url=self.config["api_base"],
            )
        return self._client

    def chat(
        self,
        messages: list[dict],
        temperature: float = 0.7,
        max_tokens: int = 2048,
        stream: bool = False,
    ):
        """调用大模型进行对话

        Args:
            messages: 消息列表 [{"role": "system", "content": "..."}, ...]
            temperature: 采样温度
            max_tokens: 最大输出 Token 数
            stream: 是否流式输出

        Returns:
            非流式: (content, usage_dict)
            流式: generator
        """
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens,
                stream=stream,
            )

            if stream:
                return self._stream_response(response)
            else:
                content = response.choices[0].message.content or ""
                usage = {
                    "prompt_tokens": response.usage.prompt_tokens if response.usage else 0,
                    "completion_tokens": response.usage.completion_tokens if response.usage else 0,
                    "total_tokens": response.usage.total_tokens if response.usage else 0,
                }
                return content, usage

        except Exception as e:
            logger.error(f"LLM 调用失败 [{self.provider}]: {e}")
            raise

    def _stream_response(self, response):
        """处理流式响应"""
        for chunk in response:
            if chunk.choices and chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content

    def test_connection(self) -> bool:
        """测试 LLM 连接是否正常"""
        try:
            messages = [{"role": "user", "content": "你好，请回复：连接成功"}]
            content, _ = self.chat(messages, max_tokens=20)
            return "连接成功" in content
        except Exception:
            return False


# LLM 服务工厂
_llm_instances: dict[str, LLMService] = {}


def get_llm_service(provider: str | None = None) -> LLMService:
    """获取 LLM 服务实例（带缓存）"""
    key = provider or settings.DEFAULT_LLM_PROVIDER
    if key not in _llm_instances:
        _llm_instances[key] = LLMService(provider)
    return _llm_instances[key]
