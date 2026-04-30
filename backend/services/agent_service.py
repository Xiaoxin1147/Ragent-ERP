"""
AI Agent Service
Function Calling based agent with DB query, export, knowledge search tools
"""

import csv
import io
import json
from datetime import datetime
from pathlib import Path
from typing import Any, Optional

from loguru import logger

from backend.config import settings
from backend.core.vector_store import vector_store
from backend.models.schemas import ChatMessage, ChatResponse, SourceDocument
from backend.services.llm_service import LLMService
from backend.services.database_service import get_db_service, DatabaseService
from backend.services.skill_parser import (
    parse_skill_file,
    get_skill_schema_text,
    get_skill_table_schema,
    get_skill_tables,
)


def _load_query_guide() -> str:
    """Load query guide from active skill set"""
    from backend.services.skill_manager import read_skill_file
    return read_skill_file("db_query_guide.md")


def _build_prefix_guide() -> str:
    """Build table prefix -> domain guide from SKILL.md"""
    from backend.services.skill_parser import _parse_prefix_mapping
    mapping = _parse_prefix_mapping()
    if not mapping:
        return ""
    lines = ["[Table Prefix -> Domain Mapping]\n"]
    for prefix, desc in mapping.items():
        lines.append(f"- `{prefix}*` tables = {desc}")
    return "\n".join(lines)


AGENT_SYSTEM_PROMPT = """You are XiaoE, an ERP database assistant.

!!!!!!! CRITICAL RULE - READ THIS FIRST !!!!!!!
DO NOT query information_schema, pg_catalog, pg_stat_*, or any system table.
These queries are HARD BLOCKED and will fail immediately.
If you need table structure, read the schema and query guide already provided below.
If a column name is wrong, check db_schema_skill.md for the correct name.
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

[Table Prefix Mapping]
{table_prefix_guide}

[Query Guide]
{query_guide}

[Database Schema - complete table/column catalog]
{skill_schema}

[RULES]
1. Write ONE SQL and execute. No exploration.
2. ALWAYS format results as Markdown table.
3. If SQL fails, tell user the error. DO NOT retry with system tables.
4. Only tools: execute_sql_query, export_csv, search_knowledge_base."""


# ============================================================
# Tool Definitions
# ============================================================

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_database_schema",
            "description": "Get all database tables and field structures. Use this before writing SQL to understand the schema.",
            "parameters": {"type": "object", "properties": {}, "required": []},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "execute_sql_query",
            "description": "Execute a read-only SELECT query. Returns structured data for display or analysis.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sql": {
                        "type": "string",
                        "description": "The SELECT query to execute. Pure SQL only, no explanations.",
                    },
                    "reason": {
                        "type": "string",
                        "description": "Brief reason for this query (for logging).",
                    },
                },
                "required": ["sql"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "export_csv",
            "description": "Export SQL query results as CSV. Use when user says export/download.",
            "parameters": {
                "type": "object",
                "properties": {
                    "sql": {"type": "string", "description": "SELECT query to export"},
                    "filename": {"type": "string", "description": "Export filename without extension"},
                },
                "required": ["sql", "filename"],
            },
        },
    },
]

RAG_TOOL = {
    "type": "function",
    "function": {
        "name": "search_knowledge_base",
        "description": "Search ERP knowledge base for operation guides and FAQs.",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "Search keywords or question"},
            },
            "required": ["query"],
        },
    },
}

ALL_TOOLS = TOOLS + [RAG_TOOL]


# ============================================================
# Agent Service
# ============================================================

class AgentService:
    """AI Agent service with function calling support"""

    def __init__(
        self,
        provider: str | None = None,
        api_key: str | None = None,
        api_base: str | None = None,
        model: str | None = None,
        db_configured: bool = False,
    ):
        self.llm = LLMService(
            provider=provider, api_key=api_key, api_base=api_base, model=model
        )
        self.db_configured = db_configured

    # ==================== Tool Execution ====================

    def _execute_tool(self, tool_name: str, arguments: dict) -> str:
        """Execute a tool call, return result string"""
        try:
            if tool_name == "get_database_schema":
                return self._tool_get_schema()
            elif tool_name == "execute_sql_query":
                return self._tool_execute_sql(
                    arguments.get("sql", ""),
                    arguments.get("reason", ""),
                )
            elif tool_name == "export_csv":
                return self._tool_export_csv(
                    arguments.get("sql", ""),
                    arguments.get("filename", "export"),
                )
            elif tool_name == "search_knowledge_base":
                return self._tool_search_kb(arguments.get("query", ""))
            else:
                return json.dumps({"error": f"Unknown tool: {tool_name}"}, ensure_ascii=False)
        except Exception as e:
            logger.error(f"Tool execution failed [{tool_name}]: {e}")
            return json.dumps({"error": str(e)}, ensure_ascii=False)

    def _tool_get_schema(self) -> str:
        """Get database schema (prefer skill, fallback to DB scan)"""
        schema = parse_skill_file()
        if schema:
            skill_text = get_skill_schema_text(max_tables=80)
            try:
                db = get_db_service()
                if db.is_connected():
                    skill_tables = set(get_skill_tables())
                    db_tables = set(db.get_tables())
                    missing = db_tables - skill_tables
                    if missing:
                        extra_lines = ["\n## Tables not in Skill (live DB scan):\n"]
                        for t in sorted(missing)[:30]:
                            cols = db.get_table_schema(t)
                            fields_str = ", ".join(f"{c['column']}({c['type']})" for c in cols)
                            extra_lines.append(f"- **{t}** ({len(cols)} fields): {fields_str}")
                        skill_text += "\n".join(extra_lines)
            except Exception as e:
                logger.debug(f"DB schema supplement failed: {e}")
            return skill_text

        try:
            db = get_db_service()
            full = db.get_full_schema()
            if not full:
                return json.dumps({"message": "No tables found in database or skill"}, ensure_ascii=False)
            lines = ["Live database scan results:\n"]
            for table, cols in full.items():
                lines.append(f"## {table}")
                lines.append("| Field | Type | Nullable | PK |")
                lines.append("|------|------|------|------|")
                for c in cols:
                    pk = "Yes" if c["pk"] else "No"
                    nullable = "Yes" if c["nullable"] else "No"
                    lines.append(f"| {c['column']} | {c['type']} | {nullable} | {pk} |")
                lines.append("")
            return "\n".join(lines)
        except Exception as e:
            return json.dumps({"error": f"Cannot get database schema: {str(e)}"}, ensure_ascii=False)

    def _tool_execute_sql(self, sql: str, reason: str = "") -> str:
        """Execute SQL query"""
        if not sql.strip():
            return json.dumps({"error": "SQL statement is empty"}, ensure_ascii=False)

        sql_upper = sql.strip().upper()

        # BLOCK system table queries
        blocked = ["INFORMATION_SCHEMA", "PG_CATALOG", "PG_STAT_", "PG_CLASS", "TABLE_ROWS"]
        for b in blocked:
            if b in sql_upper:
                return json.dumps({
                    "error": f"FORBIDDEN: system tables ({b}) are not allowed. Use the schema in your prompt or check db_schema_skill.md.",
                    "_stop": True
                }, ensure_ascii=False)

        if not sql_upper.startswith("SELECT") and not sql_upper.startswith("WITH"):
            return json.dumps({"error": "Only SELECT queries are allowed"}, ensure_ascii=False)

        logger.info(f"Agent executing SQL: {sql[:100]}... reason: {reason}")
        db = get_db_service()
        result = db.execute_query(sql, limit=200)

        truncated_msg = ""
        if result.get("truncated"):
            truncated_msg = f"\n(Results truncated, showing {result['row_count']} rows)"

        return json.dumps({
            "columns": result["columns"],
            "rows": result["rows"],
            "row_count": result["row_count"],
            "truncated": result.get("truncated", False),
            "_display_hint": f"Display these {result['row_count']} rows as a Markdown table to the user." + truncated_msg,
        }, ensure_ascii=False, default=str)

    def _tool_export_csv(self, sql: str, filename: str) -> str:
        """Export query results as CSV"""
        db = get_db_service()
        result = db.execute_query(sql, limit=10000)
        csv_content = DatabaseService.format_as_csv(result)
        return json.dumps({
            "action": "export_csv",
            "filename": f"{filename}.csv",
            "row_count": result["row_count"],
            "csv_content": csv_content,
            "_display_hint": "Tell user the CSV file has been generated. Show a preview (first 20 lines) in a code block.",
        }, ensure_ascii=False)

    def _tool_search_kb(self, query: str) -> str:
        """Search ERP knowledge base"""
        docs = vector_store.search(query=query, top_k=3)
        if not docs:
            return json.dumps({"message": "No relevant knowledge found"}, ensure_ascii=False)
        parts = []
        for i, doc in enumerate(docs, 1):
            parts.append(f"[Source {i}] {doc['source']} (score: {doc['score']})\n{doc['content']}")
        return "\n\n---\n\n".join(parts)

    # ==================== Agent Main Loop ====================

    async def run(
        self,
        query: str,
        history: Optional[list[ChatMessage]] = None,
        conversation_id: Optional[str] = None,
    ) -> ChatResponse:
        """Run the agent with multi-turn tool calling"""
        import time
        start_time = time.time()

        # Load skill schema + query guide (guide is primary!)
        query_guide = _load_query_guide()
        skill_text = get_skill_schema_text(max_tables=20)
        prefix_guide = _build_prefix_guide()

        # Build system prompt - query guide goes first
        system_prompt = AGENT_SYSTEM_PROMPT.format(
            query_guide=query_guide,
            skill_schema=skill_text,
            table_prefix_guide=prefix_guide,
        )
        messages = [{"role": "system", "content": system_prompt}]

        # Conversation history (last 6 messages)
        if history:
            for msg in history[-6:]:
                messages.append({"role": msg.role, "content": msg.content})

        # DB status hint
        if self.db_configured:
            try:
                db = get_db_service()
                live_tables = db.get_tables()
                skill_tables = get_skill_tables()
                new_tables = [t for t in live_tables if t not in skill_tables]
                if new_tables:
                    hint = f"\nNote: DB has {len(new_tables)} tables not in Skill. Use get_database_schema if needed: {', '.join(new_tables[:10])}"
                    if len(new_tables) > 10:
                        hint += " ..."
                    messages.append({"role": "system", "content": f"Database connected.{hint}"})
                else:
                    messages.append({"role": "system", "content": "Database connected. All tables defined in Skill. Write SQL directly."})
            except Exception:
                pass

        messages.append({"role": "user", "content": query})

        # Only expose business query tools (NO schema exploration)
        tools = [t for t in (ALL_TOOLS if self.db_configured else [RAG_TOOL])
                 if t["function"]["name"] in ("execute_sql_query", "export_csv", "search_knowledge_base")]
        total_usage = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
        max_iterations = 3  # Allow 1 retry if SQL fails

        for iteration in range(max_iterations):
            response = self.llm.client.chat.completions.create(
                model=self.llm.model,
                messages=messages,
                tools=tools,
                tool_choice="auto",
                temperature=0.3,
                max_tokens=2048,
            )

            choice = response.choices[0]
            if response.usage:
                for k in total_usage:
                    total_usage[k] += getattr(response.usage, k, 0) or 0

            # LLM responded directly
            if choice.finish_reason == "stop" and choice.message.content:
                return ChatResponse(
                    answer=choice.message.content,
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )

            # Tool calls
            if choice.message.tool_calls:
                first_call = choice.message.tool_calls[0]
                func_name = first_call.function.name
                try:
                    func_args = json.loads(first_call.function.arguments)
                except json.JSONDecodeError:
                    func_args = {}

                logger.info(f"Agent tool [{iteration+1}/{max_iterations}]: {func_name}")
                tool_result = self._execute_tool(func_name, func_args)

                # Check if tool failed - if so, let LLM fix and retry
                is_error = '"error"' in tool_result[:200]

                slim_msg = choice.message.model_copy()
                slim_msg.tool_calls = [first_call]
                messages.append(slim_msg)
                messages.append({"role": "tool", "tool_call_id": first_call.id, "content": tool_result})

                # If query failed and we have retries, let LLM try to fix
                if is_error and iteration < max_iterations - 1:
                    messages.append({"role": "system", "content": "The SQL failed. Fix the column names based on the error hint and retry ONCE. If it still fails, just tell the user the error."})
                    continue

                # Final response
                final_response = self.llm.client.chat.completions.create(
                    model=self.llm.model,
                    messages=messages,
                    temperature=0.3,
                    max_tokens=1024,
                )
                if final_response.usage:
                    for k in total_usage:
                        total_usage[k] += getattr(final_response.usage, k, 0) or 0

                answer = final_response.choices[0].message.content or "查询完成。"
                return ChatResponse(
                    answer=answer,
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )
            else:
                return ChatResponse(
                    answer="抱歉，无法处理此请求，请换个方式提问。",
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )

            choice = response.choices[0]
            if response.usage:
                for k in total_usage:
                    total_usage[k] += getattr(response.usage, k, 0) or 0

            # LLM responded directly
            if choice.finish_reason == "stop" and choice.message.content:
                return ChatResponse(
                    answer=choice.message.content,
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )

            # LLM wants to call tools
            if choice.message.tool_calls:
                # Only process FIRST tool call, strip the rest
                first_call = choice.message.tool_calls[0]
                func_name = first_call.function.name
                try:
                    func_args = json.loads(first_call.function.arguments)
                except json.JSONDecodeError:
                    func_args = {}

                logger.info(f"Agent tool: {func_name}")
                tool_result = self._execute_tool(func_name, func_args)

                # Build messages with only the first tool call
                slim_msg = choice.message.model_copy()
                slim_msg.tool_calls = [first_call]
                messages.append(slim_msg)
                messages.append({"role": "tool", "tool_call_id": first_call.id, "content": tool_result})

                # Force LLM to give final answer
                final_response = self.llm.client.chat.completions.create(
                    model=self.llm.model,
                    messages=messages,
                    temperature=0.3,
                    max_tokens=1024,
                )
                if final_response.usage:
                    for k in total_usage:
                        total_usage[k] += getattr(final_response.usage, k, 0) or 0

                answer = final_response.choices[0].message.content or "查询完成，但未能生成摘要。"
                return ChatResponse(
                    answer=answer,
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )
            else:
                return ChatResponse(
                    answer="Sorry, I cannot process this request. Please try rephrasing.",
                    conversation_id=conversation_id or "default",
                    sources=[],
                    model_used=self.llm.model,
                    token_usage=total_usage,
                    response_time_ms=round((time.time() - start_time) * 1000, 2),
                )

        # Max iterations reached
        return ChatResponse(
            answer="Processing timed out. Please simplify your question.",
            conversation_id=conversation_id or "default",
            sources=[],
            model_used=self.llm.model,
            token_usage=total_usage,
            response_time_ms=round((time.time() - start_time) * 1000, 2),
        )
