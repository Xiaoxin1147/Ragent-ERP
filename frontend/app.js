// ============================================
// ERP 智能问答客服 — 前端交互逻辑
// 模型设置通过弹窗配置，Key 存 localStorage
// ============================================

const API_BASE = '/api/v1';

const state = {
    conversationId: null,
    messages: [],
    currentModule: 'general',
    currentProvider: 'mimo',
    apiKey: '',
    apiBase: '',
    model: '',
    isStreaming: false,
    providers: [],
    modules: [],
};

const elements = {
    chatMessages: document.getElementById('chat-messages'),
    userInput: document.getElementById('user-input'),
    sendBtn: document.getElementById('send-btn'),
    clearBtn: document.getElementById('clear-btn'),
    moduleSelect: document.getElementById('module-select'),

    // 设置弹窗
    settingsModal: document.getElementById('settings-modal'),
    openSettingsBtn: document.getElementById('open-settings-btn'),
    closeSettingsModal: document.getElementById('close-settings-modal'),
    cancelSettingsBtn: document.getElementById('cancel-settings-btn'),
    providerSelect: document.getElementById('provider-select'),
    apiKeyInput: document.getElementById('api-key-input'),
    apiBaseInput: document.getElementById('api-base-input'),
    modelInput: document.getElementById('model-input'),
    toggleKeyBtn: document.getElementById('toggle-key-btn'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),
    settingsMsg: document.getElementById('settings-msg'),
    currentModelBadge: document.getElementById('current-model-badge'),

    // 状态 + 头部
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

const PROVIDER_NAMES = { mimo: 'MiMo (小米)', deepseek: 'DeepSeek', openai: 'OpenAI' };
const PROVIDER_ICONS = { mimo: '🚀', deepseek: '🔍', openai: '🤖' };
const PROVIDER_DEFAULTS = {
    mimo:     { base: 'https://api.xiaomimimo.com/v1',   model: 'mimo-v2.5-pro' },
    deepseek: { base: 'https://api.deepseek.com/v1',      model: 'deepseek-chat' },
    openai:   { base: 'https://api.openai.com/v1',        model: 'gpt-4o-mini' },
};

// ============================================
// 初始化
// ============================================
async function init() {
    loadSettings();
    await checkHealth();
    await loadModules();
    await loadProviders();
    await loadKnowledgeStats();
    bindEvents();
    syncAllUI();
    autoResizeTextarea();
}

// ============================================
// localStorage 持久化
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

// ============================================
// UI 同步
// ============================================
function syncAllUI() {
    syncSettingsForm();
    syncStatusBar();
    syncHeaderModel();
    syncModelBadge();
}

function syncSettingsForm() {
    elements.providerSelect.value = state.currentProvider;
    elements.apiKeyInput.value = state.apiKey;
    elements.apiBaseInput.value = state.apiBase || (PROVIDER_DEFAULTS[state.currentProvider]?.base || '');
    elements.modelInput.value = state.model || (PROVIDER_DEFAULTS[state.currentProvider]?.model || '');
}

function syncStatusBar() {
    // 状态栏显示当前用户配置的模型，而非服务器默认
    const icon = PROVIDER_ICONS[state.currentProvider] || '';
    const name = PROVIDER_NAMES[state.currentProvider] || state.currentProvider;
    const online = elements.statusIndicator.classList.contains('online');
    if (online) {
        elements.statusText.textContent = `在线 | ${icon} ${name}`;
    }
}

function syncHeaderModel() {
    const name = PROVIDER_NAMES[state.currentProvider] || state.currentProvider;
    elements.headerModel.textContent = `— ${name} | RAG 知识问答`;
}

function syncModelBadge() {
    const icon = PROVIDER_ICONS[state.currentProvider] || '';
    const shortName = { mimo: 'MiMo', deepseek: 'DeepSeek', openai: 'OpenAI' }[state.currentProvider] || state.currentProvider;
    elements.currentModelBadge.textContent = `${icon} ${shortName}`;
}

// ============================================
// API 初始化
// ============================================
async function checkHealth() {
    try {
        const res = await fetch(`${API_BASE}/health`);
        const data = await res.json();
        elements.statusIndicator.className = 'status-dot online';
        state.conversationId = generateUUID();
        syncStatusBar();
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
// 弹窗控制
// ============================================
function openSettingsModal() {
    syncSettingsForm();
    elements.settingsModal.style.display = 'flex';
    elements.settingsMsg.textContent = '';
}

function closeSettingsModal() {
    elements.settingsModal.style.display = 'none';
}

// ============================================
// 事件绑定
// ============================================
function bindEvents() {
    // 弹窗
    elements.openSettingsBtn.addEventListener('click', openSettingsModal);
    elements.closeSettingsModal.addEventListener('click', closeSettingsModal);
    elements.cancelSettingsBtn.addEventListener('click', closeSettingsModal);
    elements.settingsModal.addEventListener('click', (e) => {
        if (e.target === elements.settingsModal) closeSettingsModal();
    });

    // 切换 provider 自动填默认值
    elements.providerSelect.addEventListener('change', () => {
        const p = elements.providerSelect.value;
        const defs = PROVIDER_DEFAULTS[p];
        if (defs && !elements.apiBaseInput.dataset.userEdited) {
            elements.apiBaseInput.value = defs.base;
        }
        if (defs && !elements.modelInput.dataset.userEdited) {
            elements.modelInput.value = defs.model;
        }
    });

    // 标记用户手动编辑
    elements.apiBaseInput.addEventListener('input', () => { elements.apiBaseInput.dataset.userEdited = '1'; });
    elements.modelInput.addEventListener('input', () => { elements.modelInput.dataset.userEdited = '1'; });

    // 显示/隐藏 Key
    elements.toggleKeyBtn.addEventListener('click', () => {
        const inp = elements.apiKeyInput;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        elements.toggleKeyBtn.textContent = isPass ? '🙈' : '👁️';
    });

    // 保存设置
    elements.saveSettingsBtn.addEventListener('click', handleSaveSettings);

    // 聊天
    elements.sendBtn.addEventListener('click', sendMessage);
    elements.clearBtn.addEventListener('click', clearChat);
    elements.userInput.addEventListener('keydown', handleInputKeydown);
    elements.userInput.addEventListener('input', autoResizeTextarea);
    elements.moduleSelect.addEventListener('change', (e) => { state.currentModule = e.target.value; });
    elements.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    elements.closeSourcePanel.addEventListener('click', () => { elements.sourcePanel.style.display = 'none'; });

    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', () => { sendQuickQuestion(btn.textContent.trim()); });
    });
}

function handleSaveSettings() {
    state.currentProvider = elements.providerSelect.value;
    state.apiKey = elements.apiKeyInput.value.trim();
    state.apiBase = elements.apiBaseInput.value.trim();
    state.model = elements.modelInput.value.trim();

    if (!state.apiKey) {
        elements.settingsMsg.textContent = '⚠️ 请输入 API Key';
        elements.settingsMsg.className = 'settings-msg err';
        return;
    }

    saveSettingsToStorage();
    syncAllUI();
    clearChat();
    closeSettingsModal();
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

    if (!state.apiKey) {
        openSettingsModal();
        elements.settingsMsg.textContent = '⚠️ 请先配置 API Key';
        elements.settingsMsg.className = 'settings-msg err';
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
        const history = state.messages.slice(0, -1).map(m => ({ role: m.role, content: m.content }));

        const res = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                query,
                conversation_id: state.conversationId,
                history,
                module: state.currentModule !== 'general' ? state.currentModule : null,
                provider: state.currentProvider,
                api_key: state.apiKey || undefined,
                api_base: state.apiBase || undefined,
                model: state.model || undefined,
                stream: false,
            }),
        });

        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || '请求失败');
        }

        const data = await res.json();
        hideTypingIndicator();
        addMessage('assistant', data.answer, {
            model: data.model_used,
            tokens: data.token_usage?.total_tokens || 0,
            time: data.response_time_ms,
            sources: data.sources || [],
        });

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
    state.messages.push({ role, content, metadata, timestamp: new Date() });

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
            <span>Token: ${metadata.tokens || 0}</span>`;
        if (metadata.sources && metadata.sources.length > 0) {
            const btn = document.createElement('button');
            btn.className = 'source-btn';
            btn.textContent = `📚 参考来源 (${metadata.sources.length})`;
            btn.onclick = () => showSources(metadata.sources);
            metaEl.appendChild(btn);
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
