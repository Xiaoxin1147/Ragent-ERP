// ============================================
// ERP AI Assistant - Full Frontend Logic
// Features: Model/DB config, Agent mode, Chart rendering, Conversation history
// ============================================

const API_BASE = '/api/v1';

// State
const state = {
    conversationId: null,
    messages: [],
    currentModule: 'general',
    currentProvider: 'mimo', apiKey: '', apiBase: '', model: '',
    dbConfig: null, dbConnected: false, agentMode: true,
    isStreaming: false, providers: [], modules: [],
    conversationTitle: '新对话',
};

// DOM refs
const $ = id => document.getElementById(id);
const els = {
    chatMessages: $('chat-messages'), userInput: $('user-input'), sendBtn: $('send-btn'),
    clearBtn: $('clear-btn'), moduleSelect: $('module-select'),
    settingsModal: $('settings-modal'), openSettingsBtn: $('open-settings-btn'),
    closeSettingsModal: $('close-settings-modal'), cancelSettingsBtn: $('cancel-settings-btn'),
    providerSelect: $('provider-select'), apiKeyInput: $('api-key-input'), apiBaseInput: $('api-base-input'),
    modelInput: $('model-input'), toggleKeyBtn: $('toggle-key-btn'), saveSettingsBtn: $('save-settings-btn'),
    settingsMsg: $('settings-msg'), currentModelBadge: $('current-model-badge'),
    dbModal: $('db-modal'), openDbBtn: $('open-db-btn'), closeDbModal: $('close-db-modal'),
    cancelDbBtn: $('cancel-db-btn'), dbTypeSelect: $('db-type-select'), dbHostInput: $('db-host-input'),
    dbPortInput: $('db-port-input'), dbNameInput: $('db-name-input'), dbUserInput: $('db-user-input'),
    dbPassInput: $('db-pass-input'), dbPathInput: $('db-path-input'), dbServerFields: $('db-server-fields'),
    dbSqliteField: $('db-sqlite-field'), dbTestBtn: $('db-test-btn'), dbTestMsg: $('db-test-msg'),
    saveDbBtn: $('save-db-btn'), disconnectDbBtn: $('disconnect-db-btn'), dbStatusBadge: $('db-status-badge'),
    agentModeToggle: $('agent-mode-toggle'),
    statusIndicator: $('status-indicator'), statusText: $('status-text'), headerModel: $('header-model'),
    knowledgeCount: $('knowledge-count'), sidebar: $('sidebar'), toggleSidebarBtn: $('toggle-sidebar'),
    welcomeScreen: $('welcome-screen'), typingIndicator: $('typing-indicator'),
    sourcePanel: $('source-panel'), sourceContent: $('source-content'), closeSourcePanel: $('close-source-panel'),
    historyList: $('history-list'),
    chartModal: $('chart-modal'), chartContainer: $('chart-container'),
    chartTypeSelect: $('chart-type-select'), closeChartModal: $('close-chart-modal'),
};

const P = {
    names: { mimo: 'MiMo (小米)', deepseek: 'DeepSeek', openai: 'OpenAI' },
    icons: { mimo: '🚀', deepseek: '🔍', openai: '🤖' },
    defaults: {
        mimo: { base: 'https://api.xiaomimimo.com/v1', model: 'mimo-v2.5-pro' },
        deepseek: { base: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
        openai: { base: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
    },
    dbPorts: { mysql: 3306, postgresql: 5432, sqlserver: 1433, oracle: 1521, sqlite: 0 },
};

// ============================================================
// Init
// ============================================================
async function init() {
    loadSettings();
    await checkHealth();
    await Promise.all([loadModules(), loadProviders(), loadKnowledgeStats()]);
    checkDbStatus();
    loadHistoryList();
    bindEvents();
    syncAllUI();
    autoResizeTextarea();
}

// ============================================================
// localStorage utils
// ============================================================
function loadSettings() {
    try {
        const s = JSON.parse(localStorage.getItem('erp_ai_settings') || '{}');
        if (s.provider) state.currentProvider = s.provider;
        state.apiKey = s.apiKey || ''; state.apiBase = s.apiBase || ''; state.model = s.model || '';
    } catch (e) { }
    try { state.dbConfig = JSON.parse(localStorage.getItem('erp_db_config') || 'null'); } catch (e) { state.dbConfig = null; }
    try { state.agentMode = localStorage.getItem('erp_agent_mode') !== 'false'; } catch (e) { }
}

function saveModel() { localStorage.setItem('erp_ai_settings', JSON.stringify({ provider: state.currentProvider, apiKey: state.apiKey, apiBase: state.apiBase, model: state.model })); }
function saveDb() { state.dbConfig ? localStorage.setItem('erp_db_config', JSON.stringify(state.dbConfig)) : localStorage.removeItem('erp_db_config'); }
function saveAgent() { localStorage.setItem('erp_agent_mode', String(state.agentMode)); }
const HKEY = 'erp_conversations';

function saveHistory() {
    if (state.messages.length === 0) return;
    const convs = loadHistory();
    const now = Date.now();
    // auto-title from first user message
    const title = state.messages.find(m => m.role === 'user')?.content?.slice(0, 30) || state.conversationTitle;
    const existing = convs.find(c => c.id === state.conversationId);
    if (existing) {
        existing.messages = state.messages; existing.title = title; existing.updatedAt = now;
    } else {
        convs.push({ id: state.conversationId, title, messages: state.messages, createdAt: now, updatedAt: now });
    }
    // Keep max 20 conversations
    convs.sort((a, b) => b.updatedAt - a.updatedAt);
    localStorage.setItem(HKEY, JSON.stringify(convs.slice(0, 20)));
}

function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; }
}

function loadHistoryList() {
    const convs = loadHistory();
    const list = els.historyList;
    if (convs.length === 0) {
        list.innerHTML = '<div class="history-empty">暂无历史记录</div>';
        return;
    }
    list.innerHTML = convs.slice(0, 10).map(c => `
        <div class="history-item ${c.id === state.conversationId ? 'active' : ''}" data-id="${c.id}">
            <span class="history-title">${escapeHtml(c.title) || '新对话'}</span>
            <span class="history-time">${timeAgo(c.updatedAt)}</span>
            <button class="history-del" data-del="${c.id}">✕</button>
        </div>`).join('');
    // Click to restore
    list.querySelectorAll('.history-item').forEach(el => {
        el.addEventListener('click', e => {
            if (e.target.classList.contains('history-del')) return;
            restoreConversation(el.dataset.id);
        });
    });
    list.querySelectorAll('.history-del').forEach(el => {
        el.addEventListener('click', e => {
            e.stopPropagation();
            deleteConversation(el.dataset.del);
        });
    });
}

function restoreConversation(id) {
    const convs = loadHistory();
    const c = convs.find(x => x.id === id);
    if (!c) return;
    state.conversationId = c.id;
    state.messages = c.messages;
    state.conversationTitle = c.title;
    renderAllMessages();
    els.welcomeScreen.style.display = 'none';
    loadHistoryList();
}

function deleteConversation(id) {
    let convs = loadHistory();
    convs = convs.filter(c => c.id !== id);
    localStorage.setItem(HKEY, JSON.stringify(convs));
    if (state.conversationId === id) {
        newConversation();
    }
    loadHistoryList();
}

function newConversation() {
    saveHistory();
    state.messages = [];
    state.conversationId = genUUID();
    state.conversationTitle = '新对话';
    els.chatMessages.innerHTML = '';
    els.welcomeScreen.style.display = 'flex';
    loadHistoryList();
}

// ============================================================
// API
// ============================================================
async function checkHealth() {
    try { await fetch(`${API_BASE}/health`); els.statusIndicator.className = 'status-dot online'; updateStatusBar(); }
    catch (e) { els.statusIndicator.className = 'status-dot offline'; els.statusText.textContent = '离线'; }
}
async function checkDbStatus() {
    try { const r = await fetch(`${API_BASE}/database/status`); const d = await r.json(); state.dbConnected = d.connected; if (d.connected && !state.dbConfig) state.dbConfig = { db_type: d.db_type }; }
    catch (e) { state.dbConnected = false; }
    syncDbBadge();
}
async function loadModules() {
    try { const r = await fetch(`${API_BASE}/modules`); const data = await r.json(); const sel = els.moduleSelect; sel.innerHTML = '<option value="general">🌐 全部模块</option>'; data.modules.forEach(m => { const o = document.createElement('option'); o.value = m.id; o.textContent = m.name; sel.appendChild(o); }); }
    catch (e) { }
}
async function loadProviders() { try { const r = await fetch(`${API_BASE}/providers`); state.providers = (await r.json()).providers; } catch (e) { } }
async function loadKnowledgeStats() { try { const r = await fetch(`${API_BASE}/knowledge/stats`); els.knowledgeCount.textContent = '知识库: ' + (await r.json()).total_documents + ' 条数据'; } catch (e) { els.knowledgeCount.textContent = '知识库: 未连接'; } }

// ============================================================
// UI Sync
// ============================================================
function syncAllUI() { syncModelUI(); syncDbUI(); els.agentModeToggle.checked = state.agentMode; }
function syncModelUI() {
    els.providerSelect.value = state.currentProvider;
    els.apiKeyInput.value = state.apiKey;
    els.apiBaseInput.value = state.apiBase || (P.defaults[state.currentProvider]?.base || '');
    els.modelInput.value = state.model || (P.defaults[state.currentProvider]?.model || '');
    const icon = P.icons[state.currentProvider] || '', sn = { mimo: 'MiMo', deepseek: 'DeepSeek', openai: 'OpenAI' }[state.currentProvider] || state.currentProvider;
    els.currentModelBadge.textContent = icon + ' ' + sn;
    updateStatusBar(); updateHeaderModel();
}
function syncDbUI() {
    if (state.dbConfig) { els.dbTypeSelect.value = state.dbConfig.db_type || 'mysql'; els.dbHostInput.value = state.dbConfig.host || ''; els.dbPortInput.value = state.dbConfig.port || ''; els.dbNameInput.value = state.dbConfig.database || ''; els.dbUserInput.value = state.dbConfig.username || ''; els.dbPassInput.value = state.dbConfig.password || ''; els.dbPathInput.value = state.dbConfig.sqlite_path || ''; }
    toggleDbFields(); syncDbBadge();
}
function syncDbBadge() {
    const m = { mysql: '🐬 MySQL', postgresql: '🐘 PG', sqlserver: '🪟 MSSQL', oracle: '🔴 Oracle', sqlite: '📦 SQLite' };
    els.dbStatusBadge.textContent = state.dbConnected ? ('🟢 ' + (m[state.dbConfig?.db_type] || '已连接')) : '🔴 未连接';
}
function updateStatusBar() {
    const icon = P.icons[state.currentProvider] || '', name = P.names[state.currentProvider] || state.currentProvider;
    els.statusText.textContent = '在线 | ' + icon + ' ' + name;
}
function updateHeaderModel() { els.headerModel.textContent = '— ' + (P.names[state.currentProvider] || state.currentProvider) + ' | RAG'; }

// ============================================================
// Events
// ============================================================
function bindEvents() {
    // Model modal
    els.openSettingsBtn.onclick = () => { syncModelUI(); els.settingsMsg.textContent = ''; openModal('settings-modal'); };
    els.closeSettingsModal.onclick = () => closeModal('settings-modal');
    els.cancelSettingsBtn.onclick = () => closeModal('settings-modal');
    els.settingsModal.onclick = e => { if (e.target === els.settingsModal) closeModal('settings-modal'); };
    els.providerSelect.onchange = () => { const d = P.defaults[els.providerSelect.value]; if (d && !els.apiBaseInput.dataset.edited) els.apiBaseInput.value = d.base; if (d && !els.modelInput.dataset.edited) els.modelInput.value = d.model; };
    els.apiBaseInput.oninput = () => els.apiBaseInput.dataset.edited = '1';
    els.modelInput.oninput = () => els.modelInput.dataset.edited = '1';
    els.toggleKeyBtn.onclick = () => { const inp = els.apiKeyInput; inp.type = inp.type === 'password' ? 'text' : 'password'; els.toggleKeyBtn.textContent = inp.type === 'password' ? '👁️' : '🙈'; };
    els.saveSettingsBtn.onclick = () => {
        state.currentProvider = els.providerSelect.value; state.apiKey = els.apiKeyInput.value.trim(); state.apiBase = els.apiBaseInput.value.trim(); state.model = els.modelInput.value.trim();
        if (!state.apiKey) { els.settingsMsg.textContent = '⚠️ 请输入 API Key'; els.settingsMsg.className = 'settings-msg err'; return; }
        saveModel(); syncAllUI(); closeModal('settings-modal');
    };

    // DB modal
    els.openDbBtn.onclick = () => { syncDbUI(); toggleDbFields(); els.dbTestMsg.textContent = ''; openModal('db-modal'); };
    els.closeDbModal.onclick = () => closeModal('db-modal');
    els.cancelDbBtn.onclick = () => closeModal('db-modal');
    els.dbModal.onclick = e => { if (e.target === els.dbModal) closeModal('db-modal'); };
    els.dbTypeSelect.onchange = toggleDbFields;
    els.dbPortInput.oninput = () => els.dbPortInput.dataset.edited = '1';
    els.dbTestBtn.onclick = handleTestDb;
    els.saveDbBtn.onclick = handleSaveDb;
    els.disconnectDbBtn.onclick = handleDisconnectDb;

    // Agent
    els.agentModeToggle.onchange = () => { state.agentMode = els.agentModeToggle.checked; saveAgent(); };

    // Chat
    els.sendBtn.onclick = sendMessage;
    els.clearBtn.onclick = newConversation;
    els.userInput.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };
    els.userInput.oninput = autoResizeTextarea;
    els.moduleSelect.onchange = e => { state.currentModule = e.target.value; };
    els.toggleSidebarBtn.onclick = () => els.sidebar.classList.toggle('collapsed');
    els.closeSourcePanel.onclick = () => { els.sourcePanel.style.display = 'none'; };
    document.querySelectorAll('.quick-question').forEach(b => { b.onclick = () => { els.userInput.value = b.textContent.trim(); sendMessage(); }; });

    // Chart
    els.closeChartModal.onclick = () => closeModal('chart-modal');
    els.chartModal.onclick = e => { if (e.target === els.chartModal) closeModal('chart-modal'); };
    els.chartTypeSelect.onchange = () => renderChart();
}

function openModal(id) { $(id).style.display = 'flex'; }
function closeModal(id) { $(id).style.display = 'none'; }

function toggleDbFields() {
    const isSqlite = els.dbTypeSelect.value === 'sqlite';
    els.dbServerFields.style.display = isSqlite ? 'none' : 'block';
    els.dbSqliteField.style.display = isSqlite ? 'block' : 'none';
    if (!els.dbPortInput.dataset.edited) els.dbPortInput.value = P.dbPorts[els.dbTypeSelect.value] || '';
}

// ============================================================
// DB handlers
// ============================================================
function readDbForm() {
    const dt = els.dbTypeSelect.value;
    return dt === 'sqlite'
        ? { db_type: dt, sqlite_path: els.dbPathInput.value.trim() || ':memory:', host: '', port: 0, database: '', username: '', password: '' }
        : { db_type: dt, host: els.dbHostInput.value.trim(), port: parseInt(els.dbPortInput.value) || P.dbPorts[dt] || 3306, database: els.dbNameInput.value.trim(), username: els.dbUserInput.value.trim(), password: els.dbPassInput.value, sqlite_path: '' };
}
async function handleTestDb() {
    const cfg = readDbForm();
    els.dbTestMsg.textContent = '⏳ 测试中...'; els.dbTestMsg.className = 'settings-msg';
    try {
        const r = await fetch(`${API_BASE}/database/connect`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg) });
        const d = await r.json();
        els.dbTestMsg.textContent = r.ok ? ('✅ 连接成功！发现 ' + d.table_count + ' 张表') : ('❌ ' + (d.detail || '失败'));
        els.dbTestMsg.className = 'settings-msg ' + (r.ok ? 'ok' : 'err');
        if (r.ok) { state.dbConfig = cfg; state.dbConnected = true; saveDb(); syncDbBadge(); }
    } catch (e) { els.dbTestMsg.textContent = '❌ ' + e.message; els.dbTestMsg.className = 'settings-msg err'; }
}
async function handleSaveDb() {
    const cfg = readDbForm();
    try {
        const r = await fetch(`${API_BASE}/database/connect`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cfg) });
        if (r.ok) {
            state.dbConfig = cfg; state.dbConnected = true; saveDb(); syncDbBadge(); closeModal('db-modal');
            // Show generate skill prompt
            setTimeout(() => {
                if (confirm('数据库连接成功！是否让 AI 自动分析表结构并生成查询指南？（将消耗少量 Token）')) {
                    generateSkill();
                }
            }, 500);
        }
        else { const d = await r.json(); els.dbTestMsg.textContent = '❌ ' + (d.detail || '失败'); els.dbTestMsg.className = 'settings-msg err'; }
    } catch (e) { els.dbTestMsg.textContent = '❌ ' + e.message; els.dbTestMsg.className = 'settings-msg err'; }
}

async function generateSkill() {
    try {
        els.settingsMsg.textContent = '⏳ AI 正在分析数据库表结构...'; els.settingsMsg.className = 'settings-msg';
        const r = await fetch(`${API_BASE}/skill/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                provider: state.currentProvider,
                api_key: state.apiKey || undefined,
                api_base: state.apiBase || undefined,
                model: state.model || undefined,
            }),
            signal: AbortSignal.timeout(120000),
        });
        const d = await r.json();
        if (r.ok) {
            alert(`✅ 查询指南已生成！\n分析了 ${d.table_count} 张表\n消耗 ${d.token_usage?.total_tokens || 0} Token\n\n请重启服务加载新指南`);
        } else {
            alert('❌ 生成失败: ' + (d.detail || '未知错误'));
        }
    } catch (e) {
        alert('❌ 生成失败: ' + e.message);
    }
}
async function handleDisconnectDb() {
    await fetch(`${API_BASE}/database/disconnect`, { method: 'DELETE' });
    state.dbConfig = null; state.dbConnected = false; saveDb(); syncDbBadge(); closeModal('db-modal');
}

// ============================================================
// Chat
// ============================================================
async function sendMessage() {
    const query = els.userInput.value.trim();
    if (!query || state.isStreaming) return;
    if (!state.apiKey) { openModal('settings-modal'); els.settingsMsg.textContent = '⚠️ 请先配置 API Key'; els.settingsMsg.className = 'settings-msg err'; return; }

    els.welcomeScreen.style.display = 'none';
    addMessage('user', query);
    els.userInput.value = ''; autoResizeTextarea();
    state.isStreaming = true; els.sendBtn.disabled = true; showTyping();

    try {
        const history = state.messages.slice(0, -1).map(m => ({ role: m.role, content: m.content }));
        const useAgent = state.agentMode && state.dbConnected;
        const endpoint = useAgent ? `${API_BASE}/agent/chat` : `${API_BASE}/chat`;
        const body = { query, conversation_id: state.conversationId, history, module: state.currentModule !== 'general' ? state.currentModule : null, provider: state.currentProvider, api_key: state.apiKey || undefined, api_base: state.apiBase || undefined, model: state.model || undefined, stream: false };
        if (useAgent && state.dbConfig) { body.use_agent = true; body.db_config = state.dbConfig; }

        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(120000) });
        if (!res.ok) { const err = await res.json(); throw new Error(err.detail || '请求失败'); }
        const data = await res.json();
        hideTyping();
        addMessage('assistant', data.answer, { model: data.model_used, tokens: data.token_usage?.total_tokens || 0, time: data.response_time_ms, sources: data.sources || [] });
        saveHistory(); loadHistoryList();
    } catch (error) {
        hideTyping();
        addMessage('assistant', '❌ ' + error.message + '\n\n请检查配置是否正确。');
    } finally {
        state.isStreaming = false; els.sendBtn.disabled = false; els.userInput.focus();
    }
}

// ============================================================
// Messages
// ============================================================
function addMessage(role, content, meta = null) {
    state.messages.push({ role, content, meta, timestamp: new Date() });
    const div = document.createElement('div'); div.className = 'message ' + role;
    div.innerHTML = `<div class="message-avatar">${role === 'user' ? '👤' : '🤖'}</div>
        <div class="message-content">
            <div class="message-bubble">${renderMd(content)}</div>
            ${role === 'assistant' && meta ? `<div class="message-meta">
                <span>模型: ${escapeHtml(meta.model || '')}</span> <span>${Math.round(meta.time || 0)}ms</span> <span>${meta.tokens || 0} Token</span>
                ${meta.sources?.length ? `<button class="source-btn" data-sources='${escapeHtml(JSON.stringify(meta.sources))}'>📚 来源(${meta.sources.length})</button>` : ''}
                ${hasTabularData(content) ? `<button class="chart-btn" data-content='${escapeHtml(JSON.stringify(parseTable(content)))}'>📊 图表</button>` : ''}
            </div>` : ''}
        </div>`;
    els.chatMessages.appendChild(div);

    // Bind events for this message
    div.querySelector('.source-btn')?.addEventListener('click', function () { showSources(JSON.parse(this.dataset.sources)); });
    div.querySelector('.chart-btn')?.addEventListener('click', function () { showChart(JSON.parse(this.dataset.content)); });

    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function renderAllMessages() {
    els.chatMessages.innerHTML = '';
    state.messages.forEach(m => addMessage(m.role, m.content, m.meta));
}

// ============================================================
// Chart detection
// ============================================================
let _chartData = null;

function hasTabularData(text) {
    if (!text) return false;
    // Markdown table: | col1 | col2 |
    if (/\|.+\|/.test(text) && text.includes('---')) return true;
    // HTML table
    if (/<table/i.test(text)) return true;
    // Plain rows with numbers (data dump)
    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length >= 3) {
        const dataLines = lines.filter(l => /\d/.test(l));
        return dataLines.length >= 2;
    }
    return false;
}

function parseTable(text) {
    // Try Markdown table
    const mdLines = text.split('\n').filter(l => l.trim().startsWith('|') && !l.includes('---'));
    if (mdLines.length >= 2) {
        const headers = mdLines[0].split('|').map(s => s.trim()).filter(Boolean);
        const rows = [];
        for (let i = 1; i < mdLines.length; i++) {
            const vals = mdLines[i].split('|').map(s => s.trim()).filter(Boolean);
            if (vals.length >= headers.length) {
                const row = {};
                headers.forEach((h, j) => {
                    const v = vals[j] || '';
                    row[h] = isNaN(Number(v)) || v === '' ? v : parseFloat(v);
                });
                rows.push(row);
            }
        }
        if (rows.length > 0) return { headers, rows };
    }

    // Try plain text data (lines with numbers)
    const lines = text.split('\n').filter(l => l.trim() && /\d/.test(l));
    if (lines.length >= 2) {
        const rows = lines.map((l, i) => ({ name: 'Row ' + (i + 1), value: parseFloat(l.replace(/[^0-9.]/g, '')) || 0 }));
        return { headers: ['name', 'value'], rows };
    }

    return null;
}

function showChart(data) {
    _chartData = data;
    openModal('chart-modal');
    // Delay to ensure modal is visible and container has size
    setTimeout(() => {
        renderChart();
    }, 300);
}

function renderChart() {
    if (!_chartData || !els.chartContainer) return;
    const { headers, rows } = _chartData;
    if (!rows || rows.length === 0) return;

    const type = els.chartTypeSelect.value;
    const xCol = headers[0];
    const yCol = headers[1] || headers[0];

    // Debug: log what we're charting
    console.log('Chart data:', { headers, rowCount: rows.length, xCol, yCol, firstRow: rows[0], lastRow: rows[rows.length-1] });

    const xData = rows.map(r => String(r[xCol] ?? ''));
    const yData = rows.map(r => {
        const v = r[yCol];
        return typeof v === 'number' ? v : parseFloat(v) || 0;
    });

    // Dispose previous instance
    const existing = echarts.getInstanceByDom(els.chartContainer);
    if (existing) existing.dispose();

    const chart = echarts.init(els.chartContainer);
    
    const option = {
        tooltip: { trigger: type === 'pie' ? 'item' : 'axis' },
        grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
        xAxis: type === 'pie' ? undefined : {
            type: 'category', data: xData,
            axisLabel: { rotate: xData.length > 6 ? 45 : 0, interval: 0, fontSize: 11 }
        },
        yAxis: type === 'pie' ? undefined : { type: 'value' },
        series: [{
            type,
            data: type === 'pie'
                ? rows.map(r => ({ name: String(r[xCol] ?? ''), value: parseFloat(r[yCol]) || 0 }))
                : yData,
            label: { show: true, position: 'top', fontSize: 10 },
            itemStyle: { borderRadius: type === 'bar' ? [4, 4, 0, 0] : 0 },
        }],
        color: ['#6366f1', '#06b6d4', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'],
    };
    chart.setOption(option);

    // Handle resize
    const resizeHandler = () => chart.resize();
    window.addEventListener('resize', resizeHandler);
    // Cleanup old handler when modal closes
    els.chartModal._resizeHandler = resizeHandler;
}

// Fix: clean up on modal close
els.closeChartModal.addEventListener('click', () => {
    if (els.chartModal._resizeHandler) {
        window.removeEventListener('resize', els.chartModal._resizeHandler);
    }
    closeModal('chart-modal');
});

// ============================================================
// Sources
// ============================================================
function showSources(sources) {
    els.sourceContent.innerHTML = '<h4>📚 参考知识来源</h4>' + sources.map((s, i) => `<div class="source-item"><div class="source-header"><span class="source-label">#${i + 1}</span><span class="source-name">${escapeHtml(s.source)}</span><span class="source-score">相关度: ${(s.score * 100).toFixed(1)}%</span></div><div class="source-text">${escapeHtml(s.content)}</div></div>`).join('');
    els.sourcePanel.style.display = 'flex';
}

// ============================================================
// Utils
// ============================================================
function genUUID() { return 'conv_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9); }
function showTyping() { els.typingIndicator.style.display = 'block'; els.chatMessages.scrollTop = els.chatMessages.scrollHeight; }
function hideTyping() { els.typingIndicator.style.display = 'none'; }

function renderMd(text) {
    if (!text) return '';
    let h = escapeHtml(text);
    h = h.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\n/g, '<br>');
    return h;
}

function escapeHtml(text) { const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }
function autoResizeTextarea() { const ta = els.userInput; ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'; }

function timeAgo(ts) {
    const diff = Date.now() - ts, mins = Math.floor(diff / 60000);
    if (mins < 1) return '刚刚'; if (mins < 60) return mins + '分钟前';
    const hrs = Math.floor(mins / 60); if (hrs < 24) return hrs + '小时前';
    return Math.floor(hrs / 24) + '天前';
}

document.addEventListener('DOMContentLoaded', init);
