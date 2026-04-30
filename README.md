<p align="center">
  <img src="frontend/assets/logo.svg" alt="Logo" width="120" />
</p>

<h1 align="center">ERP 智能问答助手</h1>

<p align="center">
  <strong>基于 RAG 技术的企业 ERP 系统 AI 客服解决方案</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10+-blue.svg" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-green.svg" alt="FastAPI" />
  <img src="https://img.shields.io/badge/MiMo-V2.5--Pro-orange.svg" alt="MiMo" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License" />
  <img src="https://img.shields.io/badge/Status-Active-success.svg" alt="Status" />
</p>

---

## 📖 项目简介

**ERP 智能问答助手** 是一个面向企业用户的 AI 智能客服系统，专注于解答 ERP（企业资源计划）系统的操作问题、功能咨询和故障排查。

本系统采用 **RAG（检索增强生成）** 技术架构，将企业 ERP 知识文档向量化存储，在用户提问时自动检索相关知识片段，结合大语言模型生成精准、可溯源的回答。

> 🎯 **本项目已集成小米 MiMo 大模型 API**，作为默认推理引擎，同时支持 OpenAI、DeepSeek 等多模型切换。

## ✨ 核心特性

<table>
<tr>
<td width="50%">

- 🤖 **智能问答** — 基于企业知识库的精准问答，回答可追溯
- 📚 **RAG 架构** — 检索增强生成，知识库实时更新
- 🔌 **多模型支持** — MiMo / OpenAI / DeepSeek 一键切换
- 💬 **多轮对话** — 支持上下文记忆的连续对话
- 📊 **参考溯源** — 每条回答附带参考知识来源

</td>
<td width="50%">

- 🏭 **ERP 专精** — 内置财务、采购、销售、库存、HR、生产等模块知识
- 🌊 **流式输出** — 支持 SSE 流式响应，打字机效果
- 🎨 **现代 UI** — 简洁专业的聊天界面，支持深色/浅色主题
- 🐳 **Docker 部署** — 一键部署，开箱即用
- 📝 **文档导入** — 支持 Markdown、PDF、Word、TXT 格式

</td>
</tr>
</table>

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────────────┐
│                      用户浏览器                               │
│                  (HTML / CSS / JavaScript)                   │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTP/SSE
┌─────────────────────▼───────────────────────────────────────┐
│                    FastAPI 后端服务                           │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │ 路由层   │  │   RAG 服务   │  │   ERP 知识管理       │   │
│  │ /api/v1  │  │  检索+生成   │  │   文档导入/管理       │   │
│  └────┬─────┘  └──────┬───────┘  └──────────┬───────────┘   │
│       │               │                     │               │
│  ┌────▼───────────────▼─────────────────────▼───────────┐   │
│  │                    核心服务层                          │   │
│  │  ┌──────────────┐  ┌──────────────────────────────┐   │   │
│  │  │  LLM 服务    │  │     向量数据库 (ChromaDB)      │   │   │
│  │  │ MiMo/OpenAI  │  │   Sentence-Transformers        │   │   │
│  │  │ /DeepSeek    │  │   Embedding + Search           │   │   │
│  │  └──────────────┘  └──────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 快速开始

### 环境要求

- Python 3.10+
- pip
- (可选) Docker & Docker Compose

### 1. 克隆项目

```bash
git clone https://github.com/yourusername/erp-ai-assistant.git
cd erp-ai-assistant
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，填入你的 MiMo API Key 等信息
```

### 3. 安装依赖

```bash
# 创建虚拟环境（推荐）
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# 安装依赖
pip install -r requirements.txt
```

### 4. 启动服务

```bash
python -m backend.main
```

启动后访问：
- **前端聊天界面**: http://localhost:8000
- **API 文档 (Swagger)**: http://localhost:8000/docs
- **API 文档 (ReDoc)**: http://localhost:8000/redoc

### 5. Docker 部署

```bash
docker-compose up -d
```

## 📡 API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| `GET` | `/api/v1/health` | 健康检查 |
| `POST` | `/api/v1/chat` | 发送问答（非流式） |
| `POST` | `/api/v1/chat/stream` | 发送问答（流式） |
| `POST` | `/api/v1/knowledge/upload` | 上传知识文档 |
| `POST` | `/api/v1/knowledge/ingest` | 导入文本知识 |
| `GET` | `/api/v1/knowledge/stats` | 知识库统计 |
| `GET` | `/api/v1/modules` | ERP 模块列表 |
| `GET` | `/api/v1/providers` | LLM 提供商列表 |

### 问答请求示例

```bash
curl -X POST http://localhost:8000/api/v1/chat \
  -H "Content-Type: application/json" \
  -d '{
    "query": "如何新增一张销售订单？",
    "module": "sales",
    "stream": false
  }'
```

## 📂 项目结构

```
erp-ai-assistant/
├── backend/
│   ├── main.py                 # FastAPI 主入口
│   ├── config.py               # 配置管理
│   ├── api/
│   │   └── routes.py           # API 路由
│   ├── models/
│   │   └── schemas.py          # Pydantic 数据模型
│   ├── services/
│   │   ├── llm_service.py      # LLM 调用服务
│   │   ├── rag_service.py      # RAG 问答服务
│   │   └── erp_service.py      # ERP 知识管理
│   ├── core/
│   │   ├── embeddings.py       # 向量嵌入
│   │   └── vector_store.py     # ChromaDB 向量库
│   └── data/
│       └── erp_knowledge/      # ERP 知识文档
├── frontend/
│   ├── index.html              # 聊天界面
│   ├── style.css               # 样式
│   └── app.js                  # 交互逻辑
├── scripts/
│   ├── ingest_docs.py          # 批量导入文档
│   └── test_api.py             # API 测试
├── docker/
│   └── Dockerfile              # Docker 镜像
├── docker-compose.yml
├── requirements.txt
├── .env.example
└── README.md
```

## 🔧 配置说明

编辑 `.env` 文件配置系统参数：

```env
# 默认 LLM 提供商（mimo / openai / deepseek）
DEFAULT_LLM_PROVIDER=mimo

# MiMo API 配置 (获取地址: https://platform.xiaomimimo.com)
MIMO_API_KEY=your_mimo_api_key
MIMO_API_BASE=https://api.xiaomimimo.com/v1
MIMO_MODEL=mimo-v2.5-pro

# RAG 配置
RAG_TOP_K=5                # 检索文档数
RAG_SIMILARITY_THRESHOLD=0.7  # 相似度阈值
MAX_HISTORY_LENGTH=10      # 对话历史长度
```

## 🎯 使用场景

- ✅ **员工自助答疑** — 员工遇到操作问题，直接问 AI 不用等 IT 支持
- ✅ **新员工培训** — 新人在使用系统中随时获取操作指导
- ✅ **知识沉淀** — 将散落的操作手册、FAQ 集中管理，AI 自动检索
- ✅ **24/7 在线支持** — 不受工作时间限制，随时解答用户问题

## 🧠 关于 RAG 与 MiMo

本系统采用 RAG（Retrieval-Augmented Generation）技术：

1. **离线阶段**：将 ERP 知识文档切分为语义片段，通过 Embedding 模型向量化后存入 ChromaDB
2. **在线阶段**：用户提问 → 向量检索 → 取 Top-K 相关文档 → 与问题拼接 Prompt → MiMo 大模型生成回答

这种方式相比纯大模型问答的优势：
- **知识可控**：回答基于企业自有知识库，不会"胡编乱造"
- **实时更新**：新增知识文档后可即时生效，无需重新训练模型
- **可追溯性**：每条回答标明参考来源，便于验证

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License © 2026

---

<p align="center">
  <sub>Built with ❤️ for the MiMo 百万亿 Token 创造者激励计划</sub>
</p>
