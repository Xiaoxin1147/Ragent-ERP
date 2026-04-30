// ============================================
// ERP 智能问答客服 — 前端交互逻辑
// 支持模型设置弹窗、数据库配置弹窗、Agent 工具调用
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
    // 数据库配置
    dbConfig: null,
    dbConnected: false,
    // Agent 模式
    agentMode: true,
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

    // 模型设置弹窗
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

    // 数据库弹窗
    dbModal: document.getElementById('db-modal'),
    openDbBtn: document.getElementById('open-db-btn'),
    closeDbModal: document.getElementById('close-db-modal'),
    cancelDbBtn: document.getElementById('cancel-db-btn'),
    dbTypeSelect: document.getElementById('db-type-select'),
    dbHostInput: document.getElementById('db-host-input'),
    dbPortInput: document.getElementById('db-port-input'),
    dbNameInput: document.getElementById('db-name-input'),
    dbUserInput: document.getElementById('db-user-input'),
    dbPassInput: document.getElementById('db-pass-input'),
    dbPathInput: document.getElementById('db-path-input'),
    dbServerFields: document.getElementById('db-server-fields'),
    dbSqliteField: document.getElementById('db-sqlite-field'),
    dbTestBtn: document.getElementById('db-test-btn'),
    dbTestMsg: document.getElementById('db-test-msg'),
    saveDbBtn: document.getElementById('save-db-btn'),
    disconnectDbBtn: document.getElementById('disconnect-db-btn'),
    dbStatusBadge: document.getElementById('db-status-badge'),

    // Agent 模式
    agentModeToggle: document.getElementById('agent-mode-toggle'),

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
const DB_DEFAULT_PORTS = { mysql: 3306, postgresql: 5432, sqlserver: 1433, oracle: 1521, sqlite: 0 };

// ============================================
// 初始化
// ============================================
async function init() {
    loadAllSettings();
    await checkHealth();
    await loadModules();
    await loadProviders();
    await loadKnowledgeStats();
    checkDbStatus();
    bindEvents();
    syncAllUI();
    autoResizeTextarea();
}

// ============================================
// localStorage
// ============================================
function loadAllSettings() {
    try {
        const s = JSON.parse(localStorage.getItem('erp_ai_settings') || '{}');
        if (s.provider) state.currentProvider = s.provider;
        state.apiKey = s.apiKey || '';
        state.apiBase = s.apiBase || '';
        state.model = s.model || '';
    } catch (e) { /* ignore */ }
    try {
        state.dbConfig = JSON.parse(localStorage.getItem('erp_db_config') || 'null');
    } catch (e) { state.dbConfig = null; }
    try {
        const am = localStorage.getItem('erp_agent_mode');
        state.agentMode = am !== 'false';
    } catch (e) { /* ignore */ }
}

function saveModelSettings() {
    localStorage.setItem('erp_ai_settings', JSON.stringify({
        provider: state.currentProvider,
        apiKey: state.apiKey,
        apiBase: state.apiBase,
        model: state.model,
    }));
}

function saveDbConfig() {
    if (state.dbConfig) {
        localStorage.setItem('erp_db_config', JSON.stringify(state.dbConfig));
    } else {
        localStorage.removeItem('erp_db_config');
    }
}

function saveAgentMode() {
    localStorage.setItem('erp_agent_mode', String(state.agentMode));
}

// ============================================
// UI 同步
// ============================================
function syncAllUI() {
    syncModelUI();
    syncDbUI();
    syncAgentToggle();
}

function syncModelUI() {
    elements.providerSelect.value = state.currentProvider;
    elements.apiKeyInput.value = state.apiKey;
    elements.apiBaseInput.value = state.apiBase || (PROVIDER_DEFAULTS[state.currentProvider]?.base || '');
    elements.modelInput.value = state.model || (PROVIDER_DEFAULTS[state.currentProvider]?.model || '');
    const icon = PROVIDER_ICONS[state.currentProvider] || '';
    const sn = { mimo: 'MiMo', deepseek: 'DeepSeek', openai: 'OpenAI' }[state.currentProvider] || state.currentProvider;
    elements.currentModelBadge.textContent = `${icon} ${sn}`;
    updateStatusBar();
    updateHeaderModel();
}

function syncDbUI() {
    if (state.dbConfig) {
        elements.dbTypeSelect.value = state.dbConfig.db_type || 'mysql';
        elements.dbHostInput.value = state.dbConfig.host || 'localhost';
        elements.dbPortInput.value = state.dbConfig.port || DB_DEFAULT_PORTS[state.dbConfig.db_type] || 3306;
        elements.dbNameInput.value = state.dbConfig.database || '';
        elements.dbUserInput.value = state.dbConfig.username || '';
        elements.dbPassInput.value = state.dbConfig.password || '';
        elements.dbPathInput.value = state.dbConfig.sqlite_path || '';
    }
    toggleDbFields();
    syncDbBadge();
}

function syncDbBadge() {
    if (state.dbConnected) {
        const nameMap = { mysql: '🐬 MySQL', postgresql: '🐘 PG', sqlserver: '🪟 MSSQL', oracle: '🔴 Oracle', sqlite: '📦 SQLite' };
        elements.dbStatusBadge.textContent = `🟢 ${nameMap[state.dbConfig?.db_type] || '已连接'}`;
    } else {
        elements.dbStatusBadge.textContent = '🔴 未连接';
    }
}

function syncAgentToggle() {
    elements.agentModeToggle.checked = state.agentMode;
}

function updateStatusBar() {
    const icon = PROVIDER_ICONS[state.currentProvider] || '';
    const name = PROVIDER_NAMES[state.currentProvider] || state.currentProvider;
    if (elements.statusIndicator.classList.contains('online')) {
        elements.statusText.textContent = `在线 | ${icon} ${name}`;
    }
}

function updateHeaderModel() {
    const name = PROVIDER_NAMES[state.currentProvider] || state.currentProvider;
    elements.headerModel.textContent = `— ${name} | RAG 知识问答`;
}

// ============================================
// API 初始化
// ============================================
async function checkHealth() {
    try {
        await fetch(`${API_BASE}/health`);
        elements.statusIndicator.className = 'status-dot online';
        state.conversationId = generateUUID();
        updateStatusBar();
    } catch (e) {
        elements.statusIndicator.className = 'status-dot offline';
        elements.statusText.textContent = '离线 - 请检查服务是否启动';
    }
}

async function checkDbStatus() {
    try {
        const res = await fetch(`${API_BASE}/database/status`);
        const data = await res.json();
        state.dbConnected = data.connected;
        if (data.connected && !state.dbConfig) {
            state.dbConfig = { db_type: data.db_type };
        }
    } catch (e) {
        state.dbConnected = false;
    }
    syncDbBadge();
}

async function loadModules() {
    try {
        const res = await fetch(`${API_BASE}/modules`);
        const data = await res.json();
        const sel = elements.moduleSelect;
        sel.innerHTML = '<option value="general">🌐 全部模块</option>';
        data.modules.forEach(m => {
            const o = document.createElement('option');
            o.value = m.id; o.textContent = m.name;
            sel.appendChild(o);
        });
    } catch (e) { console.error(e); }
}

async function loadProviders() {
    try {
        const res = await fetch(`${API_BASE}/providers`);
        state.providers = (await res.json()).providers;
    } catch (e) { console.error(e); }
}

async function loadKnowledgeStats() {
    try {
        const res = await fetch(`${API_BASE}/knowledge/stats`);
        elements.knowledgeCount.textContent = `知识库: ${(await res.json()).total_documents} 条数据`;
    } catch (e) { elements.knowledgeCount.textContent = '知识库: 未连接'; }
}

// ============================================
// 弹窗
// ============================================
function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function openSettingsModal() { syncModelUI(); elements.settingsMsg.textContent = ''; openModal('settings-modal'); }
function openDbModal() { syncDbUI(); toggleDbFields(); elements.dbTestMsg.textContent = ''; openModal('db-modal'); }

// DB 类型切换
function toggleDbFields() {
    const isSqlite = elements.dbTypeSelect.value === 'sqlite';
    elements.dbServerFields.style.display = isSqlite ? 'none' : 'block';
    elements.dbSqliteField.style.display = isSqlite ? 'block' : 'none';
    if (!elements.dbPortInput.dataset.userEdited) {
        elements.dbPortInput.value = DB_DEFAULT_PORTS[elements.dbTypeSelect.value] || '';
    }
}

// ============================================
// 事件绑定
// ============================================
function bindEvents() {
    // 模型弹窗
    elements.openSettingsBtn.addEventListener('click', openSettingsModal);
    elements.closeSettingsModal.addEventListener('click', () => closeModal('settings-modal'));
    elements.cancelSettingsBtn.addEventListener('click', () => closeModal('settings-modal'));
    elements.settingsModal.addEventListener('click', e => { if (e.target === elements.settingsModal) closeModal('settings-modal'); });
    elements.providerSelect.addEventListener('change', () => {
        const p = elements.providerSelect.value;
        const d = PROVIDER_DEFAULTS[p];
        if (d && !elements.apiBaseInput.dataset.userEdited) elements.apiBaseInput.value = d.base;
        if (d && !elements.modelInput.dataset.userEdited) elements.modelInput.value = d.model;
    });
    ['apiBaseInput','modelInput'].forEach(id => {
        elements[id].addEventListener('input', () => { elements[id].dataset.userEdited = '1'; });
    });
    elements.toggleKeyBtn.addEventListener('click', () => {
        const inp = elements.apiKeyInput;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        elements.toggleKeyBtn.textContent = inp.type === 'password' ? '👁️' : '🙈';
    });
    elements.saveSettingsBtn.addEventListener('click', handleSaveModel);

    // 数据库弹窗
    elements.openDbBtn.addEventListener('click', openDbModal);
    elements.closeDbModal.addEventListener('click', () => closeModal('db-modal'));
    elements.cancelDbBtn.addEventListener('click', () => closeModal('db-modal'));
    elements.dbModal.addEventListener('click', e => { if (e.target === elements.dbModal) closeModal('db-modal'); });
    elements.dbTypeSelect.addEventListener('change', toggleDbFields);
    elements.dbPortInput.addEventListener('input', () => { elements.dbPortInput.dataset.userEdited = '1'; });
    elements.dbTestBtn.addEventListener('click', handleTestDb);
    elements.saveDbBtn.addEventListener('click', handleSaveDb);
    elements.disconnectDbBtn.addEventListener('click', handleDisconnectDb);

    // Agent 模式
    elements.agentModeToggle.addEventListener('change', () => {
        state.agentMode = elements.agentModeToggle.checked;
        saveAgentMode();
        clearChat();
    });

    // 聊天
    elements.sendBtn.addEventListener('click', sendMessage);
    elements.clearBtn.addEventListener('click', clearChat);
    elements.userInput.addEventListener('keydown', handleInputKeydown);
    elements.userInput.addEventListener('input', autoResizeTextarea);
    elements.moduleSelect.addEventListener('change', e => { state.currentModule = e.target.value; });
    elements.toggleSidebarBtn.addEventListener('click', toggleSidebar);
    elements.closeSourcePanel.addEventListener('click', () => { elements.sourcePanel.style.display = 'none'; });
    document.querySelectorAll('.quick-question').forEach(b => {
        b.addEventListener('click', () => { sendQuickQuestion(b.textContent.trim()); });
    });
}

// ============================================
// 模型设置保存
// ============================================
function handleSaveModel() {
    state.currentProvider = elements.providerSelect.value;
    state.apiKey = elements.apiKeyInput.value.trim();
    state.apiBase = elements.apiBaseInput.value.trim();
    state.model = elements.modelInput.value.trim();
    if (!state.apiKey) {
        elements.settingsMsg.textContent = '⚠️ 请输入 API Key';
        elements.settingsMsg.className = 'settings-msg err';
        return;
    }
    saveModelSettings();
    syncAllUI();
    clearChat();
    closeModal('settings-modal');
}

// ============================================
// 数据库操作
// ============================================
async function handleTestDb() {
    const config = readDbForm();
    elements.dbTestMsg.textContent = '⏳ 测试中...';
    elements.dbTestMsg.className = 'settings-msg';
    try {
        const res = await fetch(`${API_BASE}/database/connect`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(config),
        });
        const data = await res.json();
        if (res.ok) {
            elements.dbTestMsg.textContent = `✅ 连接成功！发现 ${data.table_count} 张表`;
            elements.dbTestMsg.className = 'settings-msg ok';
            state.dbConfig = config;
            state.dbConnected = true;
            saveDbConfig();
            syncDbBadge();
        } else {
            elements.dbTestMsg.textContent = `❌ ${data.detail || '连接失败'}`;
            elements.dbTestMsg.className = 'settings-msg err';
        }
    } catch (e) {
        elements.dbTestMsg.textContent = `❌ 网络错误: ${e.message}`;
        elements.dbTestMsg.className = 'settings-msg err';
    }
}

async function handleSaveDb() {
    const config = readDbForm();
    try {
        const res = await fetch(`${API_BASE}/database/connect`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(config),
        });
        if (res.ok) {
            state.dbConfig = config;
            state.dbConnected = true;
            saveDbConfig();
            syncDbBadge();
            closeModal('db-modal');
        } else {
            const data = await res.json();
            elements.dbTestMsg.textContent = `❌ ${data.detail}`;
            elements.dbTestMsg.className = 'settings-msg err';
        }
    } catch (e) {
        elements.dbTestMsg.textContent = `❌ ${e.message}`;
        elements.dbTestMsg.className = 'settings-msg err';
    }
}

async function handleDisconnectDb() {
    await fetch(`${API_BASE}/database/disconnect`, { method: 'DELETE' });
    state.dbConfig = null;
    state.dbConnected = false;
    saveDbConfig();
    syncDbBadge();
    closeModal('db-modal');
}

function readDbForm() {
    const dt = elements.dbTypeSelect.value;
    const config = { db_type: dt };
    if (dt === 'sqlite') {
        config.sqlite_path = elements.dbPathInput.value.trim() || ':memory:';
        config.host = ''; config.port = 0; config.database = ''; config.username = ''; config.password = '';
    } else {
        config.host = elements.dbHostInput.value.trim() || 'localhost';
        config.port = parseInt(elements.dbPortInput.value) || DB_DEFAULT_PORTS[dt] || 3306;
        config.database = elements.dbNameInput.value.trim();
        config.username = elements.dbUserInput.value.trim();
        config.password = elements.dbPassInput.value;
        config.sqlite_path = '';
    }
    return config;
}

// ============================================
// 消息发送
// ============================================
function handleInputKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

async function sendMessage() {
    const query = elements.userInput.value.trim();
    if (!query || state.isStreaming) return;
    if (!state.apiKey) { openSettingsModal(); elements.settingsMsg.textContent = '⚠️ 请先配置 API Key'; elements.settingsMsg.className = 'settings-msg err'; return; }

    elements.welcomeScreen.style.display = 'none';
    addMessage('user', query);
    elements.userInput.value = '';
    autoResizeTextarea();

    state.isStreaming = true;
    elements.sendBtn.disabled = true;
    showTypingIndicator();

    try {
        const history = state.messages.slice(0, -1).map(m => ({ role: m.role, content: m.content }));

        // 根据 Agent 模式和 DB 连接状态选择端点和请求体
        const useAgent = state.agentMode && state.dbConnected;
        const endpoint = useAgent ? `${API_BASE}/agent/chat` : `${API_BASE}/chat`;

        const body = {
            query,
            conversation_id: state.conversationId,
            history,
            module: state.currentModule !== 'general' ? state.currentModule : null,
            provider: state.currentProvider,
            api_key: state.apiKey || undefined,
            api_base: state.apiBase || undefined,
            model: state.model || undefined,
            stream: false,
        };

        if (useAgent && state.dbConfig) {
            body.use_agent = true;
            body.db_config = state.dbConfig;
        }

        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(120000),  // 2分钟超时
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
        addMessage('assistant', `❌ ${error.message}\n\n请检查配置是否正确。`);
        console.error('发送失败:', error);
    } finally {
        state.isStreaming = false;
        elements.sendBtn.disabled = false;
        elements.userInput.focus();
    }
}

function sendQuickQuestion(q) { elements.userInput.value = q; sendMessage(); }

// ============================================
// 消息渲染
// ============================================
function addMessage(role, content, metadata = null) {
    state.messages.push({ role, content, metadata, timestamp: new Date() });
    const msgEl = document.createElement('div'); msgEl.className = `message ${role}`;
    const aEl = document.createElement('div'); aEl.className = 'message-avatar';
    aEl.textContent = role === 'user' ? '👤' : '🤖';
    const cEl = document.createElement('div'); cEl.className = 'message-content';
    const bEl = document.createElement('div'); bEl.className = 'message-bubble';
    bEl.innerHTML = renderSimpleMarkdown(content); cEl.appendChild(bEl);

    if (role === 'assistant' && metadata) {
        const mEl = document.createElement('div'); mEl.className = 'message-meta';
        mEl.innerHTML = `<span>模型: ${escapeHtml(metadata.model||'N/A')}</span> <span>耗时: ${Math.round(metadata.time||0)}ms</span> <span>Token: ${metadata.tokens||0}</span>`;
        if (metadata.sources?.length) {
            const sb = document.createElement('button'); sb.className = 'source-btn';
            sb.textContent = `📚 参考来源 (${metadata.sources.length})`;
            sb.onclick = () => showSources(metadata.sources);
            mEl.appendChild(sb);
        }
        cEl.appendChild(mEl);
    }
    msgEl.appendChild(aEl); msgEl.appendChild(cEl);
    elements.chatMessages.appendChild(msgEl);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function showSources(sources) {
    let h = '<h4>📚 参考知识来源</h4>';
    sources.forEach((s, i) => {
        h += `<div class="source-item"><div class="source-header"><span class="source-label">#${i+1}</span><span class="source-name">${escapeHtml(s.source)}</span><span class="source-score">相关度: ${(s.score*100).toFixed(1)}%</span></div><div class="source-text">${escapeHtml(s.content)}</div></div>`;
    });
    elements.sourceContent.innerHTML = h; elements.sourcePanel.style.display = 'flex';
}

function showTypingIndicator() { elements.typingIndicator.style.display = 'block'; elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight; }
function hideTypingIndicator() { elements.typingIndicator.style.display = 'none'; }

function clearChat() {
    state.messages = []; state.conversationId = generateUUID();
    elements.chatMessages.innerHTML = ''; elements.welcomeScreen.style.display = 'flex';
}

// ============================================
// 工具函数
// ============================================
function generateUUID() { return 'conv_' + Date.now() + '_' + Math.random().toString(36).substr(2,9); }

function renderSimpleMarkdown(text) {
    if (!text) return '';
    let h = escapeHtml(text);
    h = h.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    h = h.replace(/\n/g, '<br>');
    return h;
}

function escapeHtml(text) { const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }

function autoResizeTextarea() {
    const ta = elements.userInput; ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}

function toggleSidebar() { elements.sidebar.classList.toggle('collapsed'); }

document.addEventListener('DOMContentLoaded', init);
