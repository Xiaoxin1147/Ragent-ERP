"""
数据库服务
支持 SQLite / MySQL / PostgreSQL / SQL Server / Oracle
提供连接管理、只读查询、表结构获取
"""

import sqlite3
from typing import Any, Optional

from loguru import logger

# 支持的数据库类型
SUPPORTED_DB_TYPES = ["sqlite", "mysql", "postgresql", "sqlserver", "oracle"]


class DatabaseService:
    """多数据库连接与查询服务"""

    def __init__(
        self,
        db_type: str = "sqlite",
        host: str = "localhost",
        port: int = 3306,
        database: str = "",
        username: str = "",
        password: str = "",
        sqlite_path: str = ":memory:",
    ):
        self.db_type = db_type.lower()
        self.host = host
        self.port = port
        self.database = database
        self.username = username
        self.password = password
        self.sqlite_path = sqlite_path
        self._connection: Any = None

    # ==================== 连接管理 ====================

    def connect(self):
        """建立数据库连接"""
        try:
            if self.db_type == "sqlite":
                self._connection = sqlite3.connect(self.sqlite_path)
                self._connection.row_factory = sqlite3.Row
                self._connection.execute("PRAGMA journal_mode=WAL")

            elif self.db_type == "mysql":
                import pymysql
                self._connection = pymysql.connect(
                    host=self.host,
                    port=self.port,
                    user=self.username,
                    password=self.password,
                    database=self.database,
                    charset="utf8mb4",
                    cursorclass=pymysql.cursors.DictCursor,
                    connect_timeout=5,
                )

            elif self.db_type == "postgresql":
                import psycopg2
                import psycopg2.extras
                self._connection = psycopg2.connect(
                    host=self.host,
                    port=self.port,
                    user=self.username,
                    password=self.password,
                    dbname=self.database,
                    connect_timeout=5,
                )
                self._connection.cursor_factory = psycopg2.extras.RealDictCursor

            elif self.db_type == "sqlserver":
                import pymssql
                self._connection = pymssql.connect(
                    server=self.host,
                    port=str(self.port),
                    user=self.username,
                    password=self.password,
                    database=self.database,
                    timeout=5,
                    as_dict=True,
                )

            elif self.db_type == "oracle":
                import oracledb
                oracledb.init_oracle_client()  # Thick mode, auto-find client
                dsn = f"{self.host}:{self.port}/{self.database}"
                self._connection = oracledb.connect(
                    user=self.username,
                    password=self.password,
                    dsn=dsn,
                )

            else:
                raise ValueError(f"不支持的数据库类型: {self.db_type}")

            logger.info(f"数据库连接成功: {self.db_type}://{self.host}:{self.port}/{self.database or self.sqlite_path}")

        except Exception as e:
            logger.error(f"数据库连接失败: {e}")
            raise

    def close(self):
        """关闭连接"""
        if self._connection:
            try:
                self._connection.close()
            except Exception:
                pass
            self._connection = None

    def is_connected(self) -> bool:
        """检查连接是否存活"""
        if not self._connection:
            return False
        try:
            if hasattr(self._connection, "ping"):
                self._connection.ping()
            elif self.db_type == "sqlite":
                self._connection.execute("SELECT 1")
            elif self.db_type == "sqlserver":
                cursor = self._connection.cursor()
                cursor.execute("SELECT 1")
                cursor.close()
            elif self.db_type == "oracle":
                cursor = self._connection.cursor()
                cursor.execute("SELECT 1 FROM DUAL")
                cursor.close()
            else:
                self.execute_query("SELECT 1")
            return True
        except Exception:
            return False

    # ==================== 查询 ====================

    def execute_query(self, sql: str, params: tuple = (), limit: int = 500) -> dict:
        """执行只读查询，返回结构化结果

        Args:
            sql: SQL 查询语句（仅支持 SELECT）
            params: 参数化查询参数
            limit: 最大返回行数

        Returns:
            {"columns": [...], "rows": [...], "row_count": N, "truncated": bool}
        """
        sql_upper = sql.strip().upper()
        if not sql_upper.startswith("SELECT") and not sql_upper.startswith("WITH"):
            raise ValueError("仅允许执行 SELECT 查询（只读），如需写入请使用专用接口")

        if not self._connection:
            self.connect()

        try:
            cursor = self._connection.cursor()

            if params:
                cursor.execute(sql, params)
            else:
                cursor.execute(sql)

            # 获取列名
            columns = []
            if hasattr(cursor, "description") and cursor.description:
                for desc in cursor.description:
                    if desc and len(desc) > 0:
                        columns.append(desc[0])

            # 获取数据（带行数限制）
            rows = cursor.fetchmany(limit + 1)
            if rows is None:
                rows = []
            truncated = len(rows) > limit
            if truncated:
                rows = rows[:limit]

            # 转换为字典列表
            result_rows = []
            for row in rows:
                try:
                    if isinstance(row, dict):
                        result_rows.append(row)
                    elif hasattr(row, "_asdict"):
                        result_rows.append(row._asdict())
                    elif hasattr(row, "keys") and hasattr(row, "values"):
                        result_rows.append(dict(zip(row.keys(), row.values())))
                    elif columns:
                        result_rows.append(dict(zip(columns, row)))
                    else:
                        result_rows.append({"value": str(row)})
                except Exception as row_err:
                    logger.warning(f"行转换失败: {row_err}, 原始数据: {str(row)[:100]}")
                    result_rows.append({"error": str(row_err), "raw": str(row)[:200]})

            cursor.close()
            return {
                "columns": columns,
                "rows": result_rows,
                "row_count": len(result_rows),
                "truncated": truncated,
            }

        except Exception as e:
            logger.error(f"查询执行失败 [{self.db_type}]: {e}")
            raise

    # ==================== 表结构 ====================

    def get_tables(self) -> list[str]:
        """获取所有表名"""
        if self.db_type == "sqlite":
            result = self.execute_query("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
            return [r["name"] for r in result["rows"]]
        elif self.db_type == "mysql":
            result = self.execute_query(f"SELECT TABLE_NAME as name FROM information_schema.TABLES WHERE TABLE_SCHEMA='{self.database}' ORDER BY TABLE_NAME")
            return [r["name"] for r in result["rows"]]
        elif self.db_type == "postgresql":
            result = self.execute_query("SELECT tablename as name FROM pg_catalog.pg_tables WHERE schemaname='public' ORDER BY tablename")
            return [r["name"] for r in result["rows"]]
        elif self.db_type == "sqlserver":
            result = self.execute_query("SELECT TABLE_NAME as name FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE='BASE TABLE' ORDER BY TABLE_NAME")
            return [r["name"] for r in result["rows"]]
        elif self.db_type == "oracle":
            result = self.execute_query("SELECT TABLE_NAME as name FROM USER_TABLES ORDER BY TABLE_NAME")
            return [r["name"] for r in result["rows"]]
        return []

    def get_table_schema(self, table_name: str) -> list[dict]:
        """获取指定表的结构信息"""
        if self.db_type == "sqlite":
            result = self.execute_query(f"PRAGMA table_info('{table_name}')")
            return [
                {"column": r["name"], "type": r["type"], "nullable": not r["notnull"], "pk": bool(r["pk"])}
                for r in result["rows"]
            ]
        elif self.db_type == "mysql":
            result = self.execute_query(
                "SELECT COLUMN_NAME as `column`, COLUMN_TYPE as type, IS_NULLABLE as nullable, COLUMN_KEY as `key` "
                "FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=%s AND TABLE_NAME=%s ORDER BY ORDINAL_POSITION",
                (self.database, table_name),
            )
            return [
                {"column": r["column"], "type": r["type"], "nullable": r["nullable"] == "YES", "pk": r["key"] == "PRI"}
                for r in result["rows"]
            ]
        elif self.db_type == "postgresql":
            result = self.execute_query(
                "SELECT column_name as \"column\", data_type as type, is_nullable as nullable "
                "FROM information_schema.columns WHERE table_name=%s ORDER BY ordinal_position",
                (table_name,),
            )
            return [
                {"column": r["column"], "type": r["type"], "nullable": r["nullable"] == "YES", "pk": False}
                for r in result["rows"]
            ]
        elif self.db_type == "sqlserver":
            result = self.execute_query(
                "SELECT COLUMN_NAME as [column], DATA_TYPE as type, IS_NULLABLE as nullable "
                "FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME=%s ORDER BY ORDINAL_POSITION",
                (table_name,),
            )
            return [
                {"column": r["column"], "type": r["type"], "nullable": r["nullable"] == "YES", "pk": False}
                for r in result["rows"]
            ]
        elif self.db_type == "oracle":
            result = self.execute_query(
                "SELECT COLUMN_NAME as \"column\", DATA_TYPE as type, NULLABLE as nullable "
                "FROM USER_TAB_COLUMNS WHERE TABLE_NAME=:t ORDER BY COLUMN_ID",
                (table_name.upper(),),
            )
            return [
                {"column": r["column"], "type": r["type"], "nullable": r["nullable"] == "Y", "pk": False}
                for r in result["rows"]
            ]
        return []

    def get_full_schema(self) -> dict:
        """获取完整数据库 schema"""
        tables = self.get_tables()
        schema = {}
        for table in tables:
            schema[table] = self.get_table_schema(table)
        return schema

    # ==================== 工具方法 ====================

    @staticmethod
    def format_as_csv(result: dict) -> str:
        """将查询结果格式化为 CSV 字符串"""
        if not result["rows"]:
            return ""
        lines = [",".join(result["columns"])]
        for row in result["rows"]:
            values = [str(row.get(c, "")) for c in result["columns"]]
            lines.append(",".join(f'"{v}"' for v in values))
        out = "\n".join(lines)
        if result.get("truncated"):
            out += f"\n# 结果已截断，仅显示前 {result['row_count']} 行"
        return out

    @staticmethod
    def format_as_markdown(result: dict) -> str:
        """将查询结果格式化为 Markdown 表格"""
        if not result["rows"]:
            return "*(无数据)*"
        cols = result["columns"]
        header = "| " + " | ".join(cols) + " |"
        sep = "|" + "|".join(["---" for _ in cols]) + "|"
        rows = []
        for row in result["rows"]:
            vals = [str(row.get(c, "")) for c in cols]
            rows.append("| " + " | ".join(vals) + " |")
        table = "\n".join([header, sep] + rows)
        if result.get("truncated"):
            table += f"\n\n*（结果已截断，仅显示前 {result['row_count']} 行）*"
        return table


# ==================== 全局实例管理 ====================
_db_instance: Optional[DatabaseService] = None


def get_db_service() -> DatabaseService:
    """获取全局数据库服务实例（需先调用 init_db_service 初始化）"""
    global _db_instance
    if _db_instance is None:
        raise RuntimeError("数据库未配置，请先在前端设置中配置数据库连接")
    return _db_instance


def init_db_service(config: dict) -> DatabaseService:
    """初始化数据库服务"""
    global _db_instance
    if _db_instance:
        _db_instance.close()
    _db_instance = DatabaseService(
        db_type=config.get("db_type", "sqlite"),
        host=config.get("host", "localhost"),
        port=config.get("port", 3306),
        database=config.get("database", ""),
        username=config.get("username", ""),
        password=config.get("password", ""),
        sqlite_path=config.get("sqlite_path", ":memory:"),
    )
    _db_instance.connect()
    return _db_instance
