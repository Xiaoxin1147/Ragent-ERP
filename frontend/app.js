// ============================================
// ERP 智能问答客服 — 前端交互逻辑
// ============================================

const API_BASE = '/api/v1';

// 状态管理
const state = {
    conversationId: null,
    messages: [],
    currentModule: 'general',
    isStreaming: false,
    providers: [],
    modules: [],
};

// DOM 元素
const elements = {
    chatContainer: document.getElementById('chat-container'),
    chatMessages: document.getElementById('chat-messages'),
    userInput: document.getElementById('user-input'),
    sendBtn: document.getElementById('send-btn'),
    clearBtn: document.getElementById('clear-btn'),
    moduleSelect: document.getElementById('module-select'),
    providerSelect: document.getElementById('provider-select'),
    statusIndicator: document.getElementById('status-indicator'),
    statusText: document.getElementById('status-text'),
    knowledgeCount: document.getElementById('knowledge-count'),
    sidebar: document.getElementById('sidebar'),
    toggleSidebarBtn: document.getElementById('toggle-sidebar'),
    welcomeScreen: document.getElementById('welcome-screen'),
    typingIndicator: document.getElementById('typing-indicator'),
    sourcePanel: document.getElementById('source-panel'),
    sourceContent: document.getElementById('source-content'),
    closeSourcePanel: document.getElementById('close-source-panel'),
};

// ============================================
// 初始化
// ============================================
async function init() {
    await checkHealth();
    await loadModules();
    await loadProviders();
    await loadKnowledgeStats();
    bindEvents();
    autoResizeTextarea();
}

async function checkHealth() {
    try {
        const res = await fetch(`${API_BASE}/health`);
        const data = await res.json();
        elements.statusIndicator.className = 'status-dot online';
        elements.statusText.textContent = `在线 | ${data.llm_provider} / ${data.llm_model}`;
        state.conversationId = generateUUID();
        return true;
    } catch (e) {
        elements.statusIndicator.className = 'status-dot offline';
        elements.statusText.textContent = '离线 - 请检查服务是否启动';
        return false;
    }
}

async function loadModules() {
    try {
        const res = await fetch(`${API_BASE}/modules`);
        const data = await res.json();
        state.modules = data.modules;
        
        // 填充模块选择器
        data.modules.forEach(mod => {
            const option = document.createElement('option');
            option.value = mod.id;
            option.textContent = mod.name;
            elements.moduleSelect.appendChild(option);
        });
    } catch (e) {
        console.error('加载模块失败:', e);
    }
}

async function loadProviders() {
    try {
        const res = await fetch(`${API_BASE}/providers`);
        const data = await res.json();
        state.providers = data.providers;
    } catch (e) {
        console.error('加载提供商失败:', e);
    }
}

async function loadKnowledgeStats() {
    try {
        const res = await fetch(`${API_BASE}/knowledge/stats`);
        const data = await res.json();
        elements.knowledgeCount.textContent = `知识库: ${data.total_documents} 条数据`;
    } catch (e) {
        elements.knowledgeCount.textContent = '知识库: 未连接';
    }
}

// ============================================
// 事件绑定
// ============================================
function bindEvents() {
    elements.sendBtn.addEventListener('click', sendMessage);
    elements.clearBtn.addEventListener('click', clearChat);
    elements.userInput.addEventListener('keydown', handleInputKeydown);
    elements.userInput.addEventListener('input', autoResizeTextarea);
    elements.moduleSelect.addEventListener('change', (e) => {
        state.currentModule = e.target.value;
    });
    elements.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    elements.closeSourcePanel.addEventListener('click', () => {
        elements.sourcePanel.style.display = 'none';
    });

    // 快捷问题点击
    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', () => {
            sendQuickQuestion(btn.textContent.trim());
        });
    });
}

function handleInputKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

// ============================================
// 消息发送
// ============================================
async function sendMessage() {
    const query = elements.userInput.value.trim();
    if (!query || state.isStreaming) return;

    // 隐藏欢迎界面
    elements.welcomeScreen.style.display = 'none';

    // 添加用户消息
    addMessage('user', query);
    elements.userInput.value = '';
    autoResizeTextarea();

    // 显示加载状态
    state.isStreaming = true;
    elements.sendBtn.disabled = true;
    showTypingIndicator();

    try {
        const history = state.messages.slice(0, -1).map(m => ({
            role: m.role,
            content: m.content,
        }));

        const requestBody = {
            query: query,
            conversation_id: state.conversationId,
            history: history,
            module: state.currentModule !== 'general' ? state.currentModule : null,
            stream: false,
        };

        const res = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        });

        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || '请求失败');
        }

        const data = await res.json();

        // 移除打字动画
        hideTypingIndicator();

        // 添加 AI 回复
        const metadata = {
            model: data.model_used,
            tokens: data.token_usage?.total_tokens || 0,
            time: data.response_time_ms,
            sources: data.sources || [],
        };
        addMessage('assistant', data.answer, metadata);

    } catch (error) {
        hideTypingIndicator();
        addMessage('assistant', `❌ 抱歉，出了点问题：${error.message}\n\n请检查服务是否正常运行，或稍后重试。`);
        console.error('发送消息失败:', error);
    } finally {
        state.isStreaming = false;
        elements.sendBtn.disabled = false;
        elements.userInput.focus();
    }
}

function sendQuickQuestion(question) {
    elements.userInput.value = question;
    sendMessage();
}

// ============================================
// 消息渲染
// ============================================
function addMessage(role, content, metadata = null) {
    const message = { role, content, metadata, timestamp: new Date() };
    state.messages.push(message);

    const msgEl = document.createElement('div');
    msgEl.className = `message ${role}`;

    const avatarEl = document.createElement('div');
    avatarEl.className = 'message-avatar';
    avatarEl.textContent = role === 'user' ? '👤' : '🤖';

    const contentEl = document.createElement('div');
    contentEl.className = 'message-content';

    const bubbleEl = document.createElement('div');
    bubbleEl.className = 'message-bubble';

    // 简单 Markdown 渲染
    const renderedContent = renderSimpleMarkdown(content);
    bubbleEl.innerHTML = renderedContent;

    contentEl.appendChild(bubbleEl);

    // 元数据栏 (仅 AI 消息)
    if (role === 'assistant' && metadata) {
        const metaEl = document.createElement('div');
        metaEl.className = 'message-meta';
        metaEl.innerHTML = `
            <span>模型: ${escapeHtml(metadata.model || 'N/A')}</span>
            <span>耗时: ${Math.round(metadata.time || 0)}ms</span>
            <span>Token: ${metadata.tokens || 0}</span>
        `;

        // 参考来源按钮
        if (metadata.sources && metadata.sources.length > 0) {
            const sourceBtn = document.createElement('button');
            sourceBtn.className = 'source-btn';
            sourceBtn.textContent = `📚 参考来源 (${metadata.sources.length})`;
            sourceBtn.onclick = () => showSources(metadata.sources);
            metaEl.appendChild(sourceBtn);
        }

        contentEl.appendChild(metaEl);
    }

    msgEl.appendChild(avatarEl);
    msgEl.appendChild(contentEl);
    elements.chatMessages.appendChild(msgEl);

    // 滚动到底部
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function showSources(sources) {
    let html = '<h4>📚 参考知识来源</h4>';
    sources.forEach((src, i) => {
        html += `
            <div class="source-item">
                <div class="source-header">
                    <span class="source-label">#${i + 1}</span>
                    <span class="source-name">${escapeHtml(src.source)}</span>
                    <span class="source-score">相关度: ${(src.score * 100).toFixed(1)}%</span>
                </div>
                <div class="source-text">${escapeHtml(src.content)}</div>
            </div>
        `;
    });
    elements.sourceContent.innerHTML = html;
    elements.sourcePanel.style.display = 'flex';
}

function showTypingIndicator() {
    elements.typingIndicator.style.display = 'block';
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    elements.typingIndicator.style.display = 'none';
}

function clearChat() {
    state.messages = [];
    state.conversationId = generateUUID();
    elements.chatMessages.innerHTML = '';
    elements.welcomeScreen.style.display = 'flex';
}

// ============================================
// 工具函数
// ============================================
function generateUUID() {
    return 'conv_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function renderSimpleMarkdown(text) {
    if (!text) return '';
    let html = escapeHtml(text);
    // 代码块
    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    // 行内代码
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // 粗体
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // 链接
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    // 换行
    html = html.replace(/\n/g, '<br>');
    return html;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function autoResizeTextarea() {
    const textarea = elements.userInput;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
}

function toggleSidebar() {
    elements.sidebar.classList.toggle('collapsed');
}

// 启动
document.addEventListener('DOMContentLoaded', init);
