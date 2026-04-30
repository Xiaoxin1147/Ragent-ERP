"""
LLM 大模型服务
支持 MiMo / OpenAI / DeepSeek 多提供商切换
支持从前端传入 API Key / Base / Model 覆盖 .env 配置
"""

from loguru import logger
from openai import OpenAI

from backend.config import settings, get_llm_config


class LLMService:
    """大模型调用服务"""

    def __init__(
        self,
        provider: str | None = None,
        api_key: str | None = None,
        api_base: str | None = None,
        model: str | None = None,
    ):
        """初始化 LLM 服务

        Args:
            provider: LLM 提供商 (mimo/openai/deepseek)，默认从配置读取
            api_key:  覆盖 .env 中的 API Key（前端配置）
            api_base: 覆盖 .env 中的 API 地址（前端配置）
            model:    覆盖 .env 中的模型名（前端配置）
        """
        self.provider = provider or settings.DEFAULT_LLM_PROVIDER
        self._base_config = get_llm_config(self.provider)

        # 运行时覆盖（优先使用）
        self._override_key = api_key
        self._override_base = api_base
        self._override_model = model

        # 最终使用的值
        self.api_key = api_key or self._base_config["api_key"]
        self.api_base = api_base or self._base_config["api_base"]
        self.model = model or self._base_config["model"]

        self._client = None
        logger.info(f"LLM 服务就绪: provider={self.provider}, model={self.model}")

    @property
    def client(self) -> OpenAI:
        """延迟创建 OpenAI 客户端"""
        if self._client is None:
            self._client = OpenAI(
                api_key=self.api_key,
                base_url=self.api_base,
            )
        return self._client

    def chat(
        self,
        messages: list[dict],
        temperature: float = 0.7,
        max_tokens: int = 2048,
        stream: bool = False,
    ):
        """调用大模型进行对话"""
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
