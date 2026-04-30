<p align="center">
  <img src="frontend/assets/logo.svg" alt="Logo" width="120" />
</p>

<h1 align="center">Ragent-ERP — 通用型 ERP 智能助手</h1>

<p align="center">
  <strong>基于 AI Agent + RAG 的企业 ERP 数据分析与问答系统</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-green.svg" />
  <img src="https://img.shields.io/badge/DeepSeek-V3-purple.svg" />
  <img src="https://img.shields.io/badge/ECharts-5.5-red.svg" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" />
</p>

---

## 📖 项目简介

**Ragent-ERP** 是一个通用的 AI Agent 驱动的 ERP 智能助手。不同于传统客服只做知识问答，它能够：

- 🔍 **直接查询数据库** — AI 自动生成 SQL 并执行
- 📊 **数据可视化** — 查询结果以 ECharts 图表展示
- 🧠 **智能分析** — LLM 自动推断表结构、生成业务查询指南
- 🔌 **多模型切换** — DeepSeek / OpenAI / MiMo 前端一键配置
- 🗄️ **通用适配** — 连接任何 ERP 数据库，自动生成 schema 和查询指南

## ✨ 核心特性

| 特性 | 说明 |
|------|------|
| 🤖 **AI Agent** | Function Calling + 工具调用，自动执行 SQL 查询 |
| 📊 **数据图表** | ECharts 渲染柱状图/折线图/饼图 |
| 💬 **对话历史** | 自动保存、恢复、删除，最多 20 条 |
| 🔌 **多模型** | DeepSeek / OpenAI / MiMo，前端配置 API Key |
| 🗄️ **5 种数据库** | MySQL / PostgreSQL / SQL Server / Oracle / SQLite |
| 🎯 **Skill 自动生成** | 连接新库后 LLM 自动分析表结构并生成查询指南 |
| 📚 **RAG 知识库** | ChromaDB + TF-IDF/Sentence-Transformers |
| 🐳 **Docker** | 一键部署 |

## 🏗️ 技术架构

```
用户浏览器 (HTML/CSS/JS + ECharts)
        │
┌───────▼──────────────────────────────────────────┐
│                  FastAPI 后端                       │
│                                                    │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────┐ │
│  │ Agent 服务   │  │  RAG 服务    │  │ DB 服务  │ │
│  │ Function     │  │ 检索+生成    │  │ 5种数据库 │ │
│  │ Calling      │  │              │  │ 连接管理  │ │
│  └──────┬──────┘  └──────┬───────┘  └────┬─────┘ │
│         │                │               │       │
│  ┌──────▼────────────────▼───────────────▼─────┐ │
│  │              核心服务层                       │ │
│  │  LLM Service │ ChromaDB │ Schema Analyzer    │ │
│  │  DeepSeek/   │ 向量库   │ 自动生成 Skill     │ │
│  │  OpenAI/MiMo │          │                    │ │
│  └──────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

## 🚀 快速开始

### 环境要求

- Python 3.10+
- (可选) Docker

### 1. 克隆项目

```bash
git clone https://gitee.com/get-inside_0/ragent-erp.git
cd ragent-erp
```

### 2. 安装依赖

```bash
python -m venv venv
.\venv\Scripts\Activate.ps1    # Windows
pip install -r requirements.txt
```

### 3. 启动

```bash
python -m backend.main
```

访问 `http://localhost:8000`，在左侧配置 DeepSeek API Key 即可使用。

### 4. 连接数据库（可选）

在左侧「数据库」配置中填入连接信息，保存后系统自动分析表结构并生成查询指南，之后即可用自然语言查询数据。

## 📡 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/v1/health` | 健康检查 |
| `POST` | `/api/v1/chat` | RAG 问答 |
| `POST` | `/api/v1/agent/chat` | Agent 智能问答（含 SQL 工具） |
| `POST` | `/api/v1/database/connect` | 配置数据库连接 |
| `GET` | `/api/v1/database/status` | 数据库状态 |
| `POST` | `/api/v1/skill/generate` | 自动生成查询指南 |
| `POST` | `/api/v1/skill/reload` | 刷新 Skill 缓存 |
| `POST` | `/api/v1/knowledge/upload` | 上传知识文档 |

## 📂 项目结构

```
ragent-erp/
├── backend/
│   ├── main.py                    # FastAPI 入口
│   ├── config.py                  # 配置管理
│   ├── api/routes.py              # 18 个 API 路由
│   ├── models/schemas.py          # 数据模型
│   ├── services/
│   │   ├── agent_service.py       # AI Agent (Function Calling)
│   │   ├── rag_service.py         # RAG 检索增强
│   │   ├── llm_service.py         # 多模型调用
│   │   ├── database_service.py    # 5 种数据库连接
│   │   ├── schema_analyzer.py     # 自动分析生成 Skill
│   │   ├── skill_parser.py        # Skill 文件解析
│   │   └── erp_service.py         # 知识库管理
│   ├── core/
│   │   ├── embeddings.py          # TF-IDF / Sentence-Transformers
│   │   └── vector_store.py        # ChromaDB
│   └── data/
│       ├── db_schema_skill.md     # 表结构 (自动生成)
│       ├── db_query_guide.md      # 查询指南 (自动生成)
│       └── erp_knowledge/         # RAG 知识文档
├── frontend/
│   ├── index.html                 # 聊天界面 + 弹窗
│   ├── style.css                  # 样式
│   └── app.js                     # 交互 + 图表 + 历史
├── scripts/
│   ├── ingest_docs.py
│   └── test_api.py
├── docker/
├── docker-compose.yml
└── requirements.txt
```

## 🔧 前端配置

所有配置在前端完成，无需修改代码：

| 配置项 | 说明 |
|--------|------|
| **模型设置** | 选择 DeepSeek/OpenAI/MiMo，填入 API Key，自动填充默认地址 |
| **数据库** | 选择类型 MySQL/PG/MSSQL/Oracle/SQLite，填入连接信息 |
| **Agent 模式** | 开关控制是否启用 SQL 查询工具 |

配置信息存储在浏览器 localStorage，不经过服务端。

## 🎯 使用场景

- 📊 "帮我查 3 月各客户销售额，用图表展示"
- 📋 "导出本月采购订单为 CSV"
- ❓ "如何新增一张销售订单？"（RAG 知识库）
- 📈 "对比今年和去年同期的销售额"

## 📄 许可证

MIT License © 2026
