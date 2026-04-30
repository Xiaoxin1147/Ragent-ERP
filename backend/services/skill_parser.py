"""
数据库 Schema Skill 解析器
解析 SKILL.md 格式的表结构文件，为 Agent 提供离线 schema 信息
"""

import re
from pathlib import Path
from typing import Optional

from loguru import logger

# 缓存
_skill_cache: Optional[dict] = None
_skill_tables: Optional[list[str]] = None


def parse_skill_file(filepath: str | None = None) -> dict:
    """
    解析 SKILL.md 文件，返回结构化 schema

    SKILL.md 格式：
        ### table_name
        约束: PK,FK,UK
        字段: field1(中文名), field2(中文名), ...

    Returns:
        {
            "table_name": {
                "constraints": "PK,FK,UK",
                "fields": [
                    {"name": "billid", "description": "单据ID"},
                    {"name": "billcode", "description": "单据编号"},
                    ...
                ],
                "field_count": 62
            },
            ...
        }
    """
    global _skill_cache

    if _skill_cache is not None:
        return _skill_cache

    if filepath is None:
        filepath = str(Path(__file__).parent.parent / "data" / "db_schema_skill.md")

    path = Path(filepath)
    if not path.exists():
        logger.warning(f"Schema skill 文件不存在: {filepath}")
        _skill_cache = {}
        return _skill_cache

    content = path.read_text(encoding="utf-8")
    schema = {}

    # 匹配每个表的 section
    # 格式: ### table_name\n约束: ...\n字段: ...
    table_pattern = re.compile(
        r'###\s+(\S+)\s*\n'
        r'约束:\s*(.*?)\s*\n'
        r'字段:\s*(.*?)\s*\n',
        re.MULTILINE,
    )

    for match in table_pattern.finditer(content):
        table_name = match.group(1).strip()
        # 跳过分隔线和非表名行
        if table_name.startswith("-") or table_name.startswith("=") or len(table_name) < 2:
            continue
        constraints = match.group(2).strip()
        fields_raw = match.group(3).strip()

        # 解析字段: billid(单据ID), billcode(单据编号), ...
        fields = []
        # 匹配 fieldname(中文描述) 或 fieldname
        field_pattern = re.compile(r'(\w+)(?:\(([^)]*)\))?')
        for fm in field_pattern.finditer(fields_raw):
            name = fm.group(1)
            desc = fm.group(2) if fm.group(2) else ""
            fields.append({"name": name, "description": desc})

        schema[table_name] = {
            "constraints": constraints,
            "fields": fields,
            "field_count": len(fields),
        }

    _skill_cache = schema
    logger.info(f"Schema skill 解析完成: {len(schema)} 个表")
    return schema


def get_skill_tables() -> list[str]:
    """获取 skill 中定义的所有表名"""
    global _skill_tables
    if _skill_tables is None:
        schema = parse_skill_file()
        _skill_tables = list(schema.keys())
    return _skill_tables


def _parse_prefix_mapping() -> dict:
    """从 SKILL.md 文件头部解析「表前缀 → 业务域对照」表格

    格式:
    | 前缀 | 业务域 | 核心表举例 |
    | `s_` | 销售管理 | s_deputesale, s_order |
    """
    import re
    filepath = Path(__file__).parent.parent / "data" / "db_schema_skill.md"
    if not filepath.exists():
        return {}
    content = filepath.read_text(encoding="utf-8")
    # 匹配 | `prefix` | description | ... |
    pattern = re.compile(r'\|\s*`(\w+_)`\s*\|\s*(.+?)\s*\|')
    mapping = {}
    for m in pattern.finditer(content):
        prefix = m.group(1)
        desc = m.group(2).strip()
        if prefix and desc and not prefix.startswith('-'):
            mapping[prefix] = desc
    return mapping


def get_skill_table_schema(table_name: str) -> Optional[dict]:
    """获取指定表的 schema（优先从 skill 查找）"""
    schema = parse_skill_file()
    # 尝试精确匹配
    if table_name in schema:
        return schema[table_name]
    # 尝试大小写不敏感
    lower_name = table_name.lower()
    for k, v in schema.items():
        if k.lower() == lower_name:
            return v
    return None


def get_skill_schema_text(max_tables: int = 50) -> str:
    """
    将 skill schema 格式化为 LLM 友好的文本
    表前缀映射从 SKILL.md 文件头部的表格自动读取
    """
    schema = parse_skill_file()
    if not schema:
        return ""

    # 从 SKILL.md 文件头部提取表前缀映射表
    prefix_map = _parse_prefix_mapping()

    # 构建业务域引导
    domain_lines = ["## 表前缀 → 业务域对照（来自 SKILL.md）\n"]
    domain_lines.append("根据用户需求选择正确前缀的表：\n")
    if prefix_map:
        for prefix, desc in prefix_map.items():
            domain_lines.append(f"- `{prefix}*` → {desc}")
    domain_lines.append("")

    # 按前缀分类（从文件映射表读取业务前缀）
    business_prefixes = list(prefix_map.keys()) if prefix_map else [
        's_', 'p_', 'i_', 'a_', 'ac_', 'c_', 'b_', 'hr_', 'crm_',
        'mnf_', 'w_', 'qlt_', 'f_', 'm_', 'sys_',
    ]

    # 分类：业务表 + 其他表
    business_tables = {}
    other_tables = {}
    for name, info in schema.items():
        is_biz = any(name.startswith(p) for p in business_prefixes)
        if is_biz:
            business_tables[name] = info
        else:
            other_tables[name] = info

    lines = [f"## 数据库 Schema（来自 SKILL.md，共 {len(schema)} 个表）\n"]
    lines.extend(domain_lines)

    # 先列核心业务表
    lines.append("### 核心业务表\n")
    count = 0
    for name, info in business_tables.items():
        if count >= max_tables:
            break
        count += 1
        fields_str = ", ".join(
            f"{f['name']}({f['description']})" if f['description'] else f['name']
            for f in info['fields']
        )
        lines.append(f"- **{name}** (约束: {info['constraints']}, {info['field_count']}个字段)")
        lines.append(f"  字段: {fields_str}")

    if other_tables:
        lines.append(f"\n### 其他表（共 {len(other_tables)} 个，按需查询）\n")
        for i, (name, info) in enumerate(other_tables.items()):
            if i >= 20:  # 只展示前20个
                lines.append(f"\n_... 还有 {len(other_tables) - 20} 个表，如需使用请调用 get_database_schema 查看完整结构_")
                break
            fields_str = ", ".join(
                f"{f['name']}({f['description']})" if f['description'] else f['name']
                for f in info['fields'][:10]
            )
            if info['field_count'] > 10:
                fields_str += f" ... (+{info['field_count'] - 10}个字段)"
            lines.append(f"- **{name}** ({info['field_count']}字段): {fields_str}")

    return "\n".join(lines)


def invalidate_cache():
    """清除缓存（skill 文件更新后调用）"""
    global _skill_cache, _skill_tables
    _skill_cache = None
    _skill_tables = None
