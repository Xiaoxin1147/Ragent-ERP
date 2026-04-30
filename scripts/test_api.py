"""
API 接口测试脚本
用于验证各个 API 接口是否正常工作

用法:
    python scripts/test_api.py
    python scripts/test_api.py --host http://localhost:8000
"""

import argparse
import json
import sys
import time
from urllib.request import Request, urlopen
from urllib.error import URLError


class APITester:
    """API 测试器"""

    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url.rstrip("/")
        self.api_base = f"{self.base_url}/api/v1"
        self.passed = 0
        self.failed = 0
        self.total = 0

    def _request(self, method: str, path: str, body: dict = None) -> dict:
        """发送 HTTP 请求"""
        url = f"{self.api_base}{path}"
        data = json.dumps(body).encode() if body else None
        req = Request(url, data=data, method=method)
        req.add_header("Content-Type", "application/json")

        start = time.time()
        try:
            with urlopen(req, timeout=30) as resp:
                elapsed = (time.time() - start) * 1000
                content = resp.read().decode()
                return {
                    "status": resp.status,
                    "body": json.loads(content) if content else {},
                    "elapsed_ms": round(elapsed, 2),
                    "error": None,
                }
        except URLError as e:
            return {
                "status": getattr(e, "code", 500),
                "body": {},
                "elapsed_ms": 0,
                "error": str(e),
            }

    def test(self, name: str, method: str, path: str, body: dict = None,
             expected_status: int = 200, check_keys: list = None):
        """运行单个测试"""
        self.total += 1
        print(f"\n🧪 [{self.total}] {name}")
        print(f"   {method} {path}")

        result = self._request(method, path, body)

        if result["status"] != expected_status:
            self.failed += 1
            print(f"   ❌ 失败: 期望状态 {expected_status}, 实际 {result['status']}")
            if result["error"]:
                print(f"   错误: {result['error']}")
            return False

        if check_keys:
            for key in check_keys:
                if key not in result["body"]:
                    self.failed += 1
                    print(f"   ❌ 失败: 响应缺少字段 '{key}'")
                    print(f"   响应: {json.dumps(result['body'], ensure_ascii=False)[:200]}")
                    return False

        self.passed += 1
        print(f"   ✅ 通过 ({result['elapsed_ms']}ms)")
        return True

    def run_all(self):
        """运行所有测试"""
        print("=" * 60)
        print("🧪 ERP AI Assistant API 测试")
        print(f"📍 目标地址: {self.base_url}")
        print("=" * 60)

        # 1. 健康检查
        self.test("健康检查", "GET", "/health", check_keys=["status", "llm_provider", "vector_store_size"])

        # 2. 模块列表
        self.test("ERP 模块列表", "GET", "/modules", check_keys=["modules"])

        # 3. 知识库统计
        self.test("知识库统计", "GET", "/knowledge/stats", check_keys=["total_documents"])

        # 4. 知识导入
        self.test(
            "导入文本知识",
            "POST",
            "/knowledge/ingest",
            body={"content": "这是测试文档。ERP 系统是一种企业管理软件。", "source": "test", "module": "general"},
            check_keys=["status", "chunks_added"],
        )

        # 5. 聊天问答
        self.test(
            "AI 问答（非流式）",
            "POST",
            "/chat",
            body={
                "query": "什么是ERP系统？",
                "module": "general",
                "stream": False,
            },
            check_keys=["answer", "conversation_id", "model_used", "sources"],
        )

        # 6. 聊天问答（指定模块）
        self.test(
            "AI 问答（财务模块）",
            "POST",
            "/chat",
            body={
                "query": "如何生成资产负债表？",
                "module": "finance",
                "stream": False,
            },
            check_keys=["answer", "sources"],
        )

        # 7. 提供商列表
        self.test("LLM 提供商列表", "GET", "/providers", check_keys=["providers", "default"])

        # 打印结果
        print("\n" + "=" * 60)
        print("📊 测试结果汇总")
        print(f"   总计: {self.total} | 通过: {self.passed} ✅ | 失败: {self.failed} ❌")
        if self.failed > 0:
            print(f"\n⚠️  有 {self.failed} 个测试失败，请检查服务状态")
        else:
            print("\n🎉 所有测试通过！")
        print("=" * 60)

        return self.failed == 0


def main():
    parser = argparse.ArgumentParser(description="API 接口测试")
    parser.add_argument(
        "--host",
        type=str,
        default="http://localhost:8000",
        help="服务地址",
    )
    args = parser.parse_args()

    tester = APITester(base_url=args.host)
    success = tester.run_all()
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
