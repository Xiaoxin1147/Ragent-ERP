// ============================================
// ERP 智能问答客服 — 前端交互逻辑
// 支持在页面内直接配置 API Key 和模型
// ============================================

const API_BASE = '/api/v1';

// 状态管理
const state = {
    conversationId: null,
    messages: [],
    currentModule: 'general',
    currentProvider: 'mimo',
    // 用户配置（存 localStorage）
    apiKey: '',
    apiBase: '',
    model: '',
    isStreaming: false,
    providers: [],
    modules: [],
};

// DOM 元素
const elements = {
    chatMessages: document.getElementById('chat-messages'),
    userInput: document.getElementById('user-input'),
    sendBtn: document.getElementById('send-btn'),
    clearBtn: document.getElementById('clear-btn'),
    moduleSelect: document.getElementById('module-select'),
    providerSelect: document.getElementById('provider-select'),
    apiKeyInput: document.getElementById('api-key-input'),
    apiBaseInput: document.getElementById('api-base-input'),
    modelInput: document.getElementById('model-input'),
    toggleKeyBtn: document.getElementById('toggle-key-btn'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),
    settingsMsg: document.getElementById('settings-msg'),
    statusIndicator: document.getElementById('status-indicator'),
    statusText: document.getElementById('status-text'),
    headerModel: document.getElementById('header-model'),
    knowledgeCount: document.getElementById('knowledge-count'),
    sidebar: document.getElementById('sidebar'),
    toggleSidebarBtn: document.getElementById('toggle-sidebar'),
    welcomeScreen: document.getElementById('welcome-screen'),
    typingIndicator: document.getElementById('typing-indicator'),
    sourcePanel: document.getElementById('source-panel'),
    sourceContent: document.getElementById('source-content'),
    closeSourcePanel: document.getElementById('close-source-panel'),
};

// 模型名称和默认配置
const PROVIDER_NAMES = { mimo: 'MiMo (小米)', deepseek: 'DeepSeek', openai: 'OpenAI' };
const PROVIDER_DEFAULTS = {
    mimo:    { base: 'https://api.xiaomimimo.com/v1',   model: 'mimo-v2.5-pro' },
    deepseek:{ base: 'https://api.deepseek.com/v1',      model: 'deepseek-chat' },
    openai:  { base: 'https://api.openai.com/v1',        model: 'gpt-4o-mini' },
};

// ============================================
// 初始化
// ============================================
async function init() {
    loadSettings();        // 从 localStorage 恢复
    await checkHealth();
    await loadModules();
    await loadProviders();
    await loadKnowledgeStats();
    bindEvents();
    autoResizeTextarea();
    syncProviderDefaults(); // 根据当前 provider 显示默认地址/模型
}

// ============================================
// 设置持久化 (localStorage)
// ============================================
const SETTINGS_KEY = 'erp_ai_settings';

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        if (saved) {
            state.currentProvider = saved.provider || 'mimo';
            state.apiKey = saved.apiKey || '';
            state.apiBase = saved.apiBase || '';
            state.model = saved.model || '';
        }
    } catch (e) { /* ignore */ }
}

function saveSettingsToStorage() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
        provider: state.currentProvider,
        apiKey: state.apiKey,
        apiBase: state.apiBase,
        model: state.model,
    }));
}

function syncUIToSettings() {
    // 把 state 的值填到输入框
    elements.providerSelect.value = state.currentProvider;
    elements.apiKeyInput.value = state.apiKey;
    elements.apiBaseInput.value = state.apiBase || (PROVIDER_DEFAULTS[state.currentProvider]?.base || '');
    elements.modelInput.value = state.model || (PROVIDER_DEFAULTS[state.currentProvider]?.model || '');
    updateHeaderModel();
}

function syncSettingsFromUI() {
    state.currentProvider = elements.providerSelect.value;
    state.apiKey = elements.apiKeyInput.value.trim();
    state.apiBase = elements.apiBaseInput.value.trim();
    state.model = elements.modelInput.value.trim();
}

function syncProviderDefaults() {
    // 切换 provider 时自动填入该 provider 的默认 base/model（如果用户没手动填过）
    const defs = PROVIDER_DEFAULTS[state.currentProvider];
    if (defs && !elements.apiBaseInput.value.trim()) {
        elements.apiBaseInput.value = defs.base;
    }
    if (defs && !elements.modelInput.value.trim()) {
        elements.modelInput.value = defs.model;
    }
}

function showSettingsMsg(text, ok = true) {
    elements.settingsMsg.textContent = text;
    elements.settingsMsg.className = 'settings-msg ' + (ok ? 'ok' : 'err');
    setTimeout(() => { elements.settingsMsg.textContent = ''; }, 3000);
}

// ============================================
// API 初始化
// ============================================
async function checkHealth() {
    try {
        const res = await fetch(`${API_BASE}/health`);
        const data = await res.json();
        elements.statusIndicator.className = 'status-dot online';
        elements.statusText.textContent = `在线 | ${PROVIDER_NAMES[data.llm_provider] || data.llm_provider} / ${data.llm_model}`;
        if (!state.currentProvider) state.currentProvider = data.llm_provider || 'mimo';
        state.conversationId = generateUUID();
        syncUIToSettings();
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
        const sel = elements.moduleSelect;
        sel.innerHTML = '<option value="general">🌐 全部模块</option>';
        data.modules.forEach(mod => {
            const opt = document.createElement('option');
            opt.value = mod.id;
            opt.textContent = mod.name;
            sel.appendChild(opt);
        });
    } catch (e) { console.error('加载模块失败:', e); }
}

async function loadProviders() {
    try {
        const res = await fetch(`${API_BASE}/providers`);
        const data = await res.json();
        state.providers = data.providers;
    } catch (e) { console.error('加载提供商失败:', e); }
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

    // 切换 provider 时自动填入默认值
    elements.providerSelect.addEventListener('change', () => {
        state.currentProvider = elements.providerSelect.value;
        syncProviderDefaults();
        updateHeaderModel();
    });

    // 显示/隐藏 Key
    elements.toggleKeyBtn.addEventListener('click', () => {
        const inp = elements.apiKeyInput;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        elements.toggleKeyBtn.textContent = isPass ? '🙈' : '👁️';
    });

    // 保存设置
    elements.saveSettingsBtn.addEventListener('click', handleSaveSettings);

    elements.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    elements.closeSourcePanel.addEventListener('click', () => {
        elements.sourcePanel.style.display = 'none';
    });

    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', () => {
            sendQuickQuestion(btn.textContent.trim());
        });
    });
}

function handleSaveSettings() {
    syncSettingsFromUI();
    saveSettingsToStorage();
    updateHeaderModel();
    clearChat();
    showSettingsMsg('✅ 设置已保存！');
}

function handleInputKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

// ============================================
// UI 更新
// ============================================
function updateHeaderModel() {
    const name = PROVIDER_NAMES[state.currentProvider] || state.currentProvider;
    elements.headerModel.textContent = `— ${name} | RAG 知识问答`;
}

// ============================================
// 消息发送
// ============================================
async function sendMessage() {
    const query = elements.userInput.value.trim();
    if (!query || state.isStreaming) return;

    // 如果没有保存过 Key，提示
    if (!state.apiKey) {
        showSettingsMsg('⚠️ 请先在左侧设置 API Key', false);
        return;
    }

    elements.welcomeScreen.style.display = 'none';
    addMessage('user', query);
    elements.userInput.value = '';
    autoResizeTextarea();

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
            provider: state.currentProvider,
            api_key: state.apiKey || undefined,
            api_base: state.apiBase || undefined,
            model: state.model || undefined,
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
        hideTypingIndicator();

        const metadata = {
            model: data.model_used,
            tokens: data.token_usage?.total_tokens || 0,
            time: data.response_time_ms,
            sources: data.sources || [],
        };
        addMessage('assistant', data.answer, metadata);

    } catch (error) {
        hideTypingIndicator();
        addMessage('assistant', `❌ ${error.message}\n\n请检查 API Key 和模型设置是否正确。`);
        console.error('发送失败:', error);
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
    bubbleEl.innerHTML = renderSimpleMarkdown(content);
    contentEl.appendChild(bubbleEl);

    if (role === 'assistant' && metadata) {
        const metaEl = document.createElement('div');
        metaEl.className = 'message-meta';
        metaEl.innerHTML = `
            <span>模型: ${escapeHtml(metadata.model || 'N/A')}</span>
            <span>耗时: ${Math.round(metadata.time || 0)}ms</span>
            <span>Token: ${metadata.tokens || 0}</span>
        `;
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
            </div>`;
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
    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    html = html.replace(/\n/g, '<br>');
    return html;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function autoResizeTextarea() {
    const ta = elements.userInput;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}

function toggleSidebar() {
    elements.sidebar.classList.toggle('collapsed');
}

document.addEventListener('DOMContentLoaded', init);
