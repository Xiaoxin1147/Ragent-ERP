"""
Schema Auto-Discovery Service
Analyzes any ERP database schema using LLM and generates a custom query guide.
"""

from pathlib import Path
from loguru import logger

from backend.services.database_service import get_db_service
from backend.services.llm_service import LLMService


SCHEMA_ANALYSIS_PROMPT = """You are a database schema analyst. Given the following database tables and columns, generate TWO things:

{schema_summary}

## Task 1: Generate Schema Skill File

Create a complete schema file in this EXACT format for every table:

```
### table_name
约束: PK,FK
字段: column1(description), column2(description), ...
```

Rules:
- Infer Chinese descriptions from English column names (e.g., "amount" → "金额", "billdate" → "单据日期")
- Mark primary keys with PK, foreign keys with FK
- Include ALL columns for ALL tables
- Reference only ACTUAL table and column names from above

## Task 2: Generate Query Guide

Create a query guide with:
1. Table prefix → business domain mapping
2. Common business questions → exact table names
3. Key fields for each domain
4. 3-5 SQL query examples using real table/column names

## Output Format:

```json
{{
  "schema_skill": "### table1\\n约束: ...\\n字段: ...\\n\\n### table2\\n...",
  "query_guide": "# Query Guide\\n\\n## Sales\\n..."
}}
```

Generate BOTH now. Use ONLY actual table/column names from above."""


class SchemaAnalyzer:

    def __init__(self, provider=None, api_key=None, api_base=None, model=None):
        self.llm = LLMService(provider=provider, api_key=api_key, api_base=api_base, model=model)

    def analyze(self) -> dict:
        db = get_db_service()
        tables = db.get_tables()
        if not tables:
            raise ValueError("Database has no tables")

        schema_lines = []
        for tn in tables:
            try:
                cols = db.get_table_schema(tn)
                schema_lines.append(f"- **{tn}** ({len(cols)} cols): " + ", ".join(f"{c['column']}({c['type']})" for c in cols))
            except Exception:
                schema_lines.append(f"- **{tn}**: (unable to read)")

        prompt = SCHEMA_ANALYSIS_PROMPT.format(schema_summary="\n".join(schema_lines))
        logger.info(f"Analyzing {len(tables)} tables...")

        messages = [{"role": "user", "content": prompt}]
        content, usage = self.llm.chat(messages=messages, temperature=0.3, max_tokens=8192)
        logger.info(f"Analysis done: {len(content)} chars, {usage['total_tokens']} tokens")

        # Parse JSON response
        import json, re
        json_match = re.search(r'\{[\s\S]*"schema_skill"[\s\S]*\}', content)
        if json_match:
            try:
                parsed = json.loads(json_match.group())
                return {"schema_skill": parsed["schema_skill"], "query_guide": parsed["query_guide"], "table_count": len(tables), "token_usage": usage}
            except Exception:
                pass
        # Fallback: split by markers
        return {"schema_skill": content, "query_guide": content, "table_count": len(tables), "token_usage": usage}

    def generate_and_save(self, output_dir=None) -> dict:
        result = self.analyze()
        if output_dir is None:
            output_dir = str(Path(__file__).parent.parent / "data")
        out = Path(output_dir)

        # Save schema skill
        schema_path = out / "db_schema_skill.md"
        schema_path.write_text(f"# Database Schema (Auto-Generated)\n\n{result['schema_skill']}", encoding="utf-8")

        # Save query guide with rules header
        guide_path = out / "db_query_guide.md"
        guide_content = f"""# Database Query Guide (Auto-Generated)

> Generated from {result['table_count']} tables. Edit freely.

---

## Iron Rules

1. FORBIDDEN: information_schema, pg_*, system tables, DISTINCT exploration
2. Write ONE SQL and execute. No exploring, no checking if tables have data.
3. Return results as Markdown table (| col1 | col2 |). Frontend auto-renders charts.
4. Only 3 tools exist: execute_sql_query, export_csv, search_knowledge_base. Do NOT hallucinate charts/graph tools.
5. If SQL fails, tell user the error and STOP. Do not retry other tables.

---

{result['query_guide']}
"""
        guide_path.write_text(guide_content, encoding="utf-8")

        logger.info(f"Skills saved: {schema_path}, {guide_path}")
        result["saved_schema"] = str(schema_path)
        result["saved_guide"] = str(guide_path)
        return result
