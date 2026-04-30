"""
批量文档导入脚本
用于将 ERP 知识库目录下的文档批量导入到向量数据库

用法:
    python scripts/ingest_docs.py
    python scripts/ingest_docs.py --dir ./my_docs --module finance
"""

import argparse
import sys
from pathlib import Path

# 添加项目根目录到 Python 路径
sys.path.insert(0, str(Path(__file__).parent.parent))

from backend.services.erp_service import erp_service
from backend.models.schemas import ERPModule


def main():
    parser = argparse.ArgumentParser(description="批量导入 ERP 知识文档")
    parser.add_argument(
        "--dir",
        type=str,
        default="backend/data/erp_knowledge",
        help="文档目录路径",
    )
    parser.add_argument(
        "--module",
        type=str,
        default="general",
        choices=[m.value for m in ERPModule],
        help="ERP 模块分类",
    )
    parser.add_argument(
        "--clear",
        action="store_true",
        help="导入前先清空知识库",
    )
    args = parser.parse_args()

    dir_path = Path(args.dir)
    if not dir_path.exists():
        print(f"❌ 目录不存在: {dir_path}")
        sys.exit(1)

    if args.clear:
        confirm = input("⚠️  确认清空知识库? (yes/no): ")
        if confirm.lower() == "yes":
            erp_service.clear_knowledge_base()
            print("✅ 知识库已清空")
        else:
            print("已取消清空操作")

    print(f"📁 正在导入目录: {dir_path}")
    print(f"🏷️  模块分类: {args.module}")
    print("-" * 50)

    result = erp_service.import_directory(str(dir_path), module=args.module)

    print(f"\n📊 导入结果:")
    print(f"   文件数: {result['total_files']}")
    print(f"   文档块: {result['total_chunks']}")
    print(f"   错误数: {len(result['errors'])}")

    if result["errors"]:
        print(f"\n⚠️  导入错误:")
        for err in result["errors"]:
            print(f"   - {err['file']}: {err['error']}")

    # 显示统计
    stats = erp_service.get_stats()
    print(f"\n📈 当前知识库状态:")
    print(f"   总文档块数: {stats['total_documents']}")
    print(f"   存储路径: {stats['store_path']}")


if __name__ == "__main__":
    main()
