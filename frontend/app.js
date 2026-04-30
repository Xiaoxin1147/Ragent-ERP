// ============================================
// ERP AI Assistant - Full Frontend Logic
// ============================================
const API_BASE='/api/v1';
const state={conversationId:null,messages:[],currentProvider:'mimo',apiKey:'',apiBase:'',model:'',dbConfig:null,dbConnected:false,agentMode:true,isStreaming:false,conversationTitle:'New Chat'};
const $=id=>document.getElementById(id);
const els={
chatMessages:$('chat-messages'),userInput:$('user-input'),sendBtn:$('send-btn'),clearBtn:$('clear-btn'),reloadSkillBtn:$('reload-skill-btn'),
uploadDocBtn:$('upload-doc-btn'),docFileInput:$('doc-file-input'),uploadModal:$('upload-modal'),uploadDropzone:$('upload-dropzone'),uploadFileList:$('upload-file-list'),startUploadBtn:$('start-upload-btn'),uploadMsg:$('upload-msg'),closeUploadModal:$('close-upload-modal'),cancelUploadBtn:$('cancel-upload-btn'),
settingsModal:$('settings-modal'),openSettingsBtn:$('open-settings-btn'),closeSettingsModal:$('close-settings-modal'),cancelSettingsBtn:$('cancel-settings-btn'),
providerSelect:$('provider-select'),apiKeyInput:$('api-key-input'),apiBaseInput:$('api-base-input'),modelInput:$('model-input'),toggleKeyBtn:$('toggle-key-btn'),saveSettingsBtn:$('save-settings-btn'),settingsMsg:$('settings-msg'),currentModelBadge:$('current-model-badge'),
dbModal:$('db-modal'),openDbBtn:$('open-db-btn'),closeDbModal:$('close-db-modal'),cancelDbBtn:$('cancel-db-btn'),dbTypeSelect:$('db-type-select'),dbHostInput:$('db-host-input'),dbPortInput:$('db-port-input'),dbNameInput:$('db-name-input'),dbUserInput:$('db-user-input'),dbPassInput:$('db-pass-input'),dbPathInput:$('db-path-input'),dbServerFields:$('db-server-fields'),dbSqliteField:$('db-sqlite-field'),dbTestBtn:$('db-test-btn'),dbTestMsg:$('db-test-msg'),saveDbBtn:$('save-db-btn'),disconnectDbBtn:$('disconnect-db-btn'),dbStatusBadge:$('db-status-badge'),
agentModeToggle:$('agent-mode-toggle'),statusIndicator:$('status-indicator'),statusText:$('status-text'),headerModel:$('header-model'),knowledgeCount:$('knowledge-count'),sidebar:$('sidebar'),toggleSidebarBtn:$('toggle-sidebar'),welcomeScreen:$('welcome-screen'),typingIndicator:$('typing-indicator'),sourcePanel:$('source-panel'),sourceContent:$('source-content'),closeSourcePanel:$('close-source-panel'),historyList:$('history-list'),
chartModal:$('chart-modal'),chartContainer:$('chart-container'),chartTypeSelect:$('chart-type-select'),closeChartModal:$('close-chart-modal'),
};
const P={names:{mimo:'MiMo',deepseek:'DeepSeek',openai:'OpenAI'},icons:{mimo:'\u{1F680}',deepseek:'\u{1F50D}',openai:'\u{1F916}'},defaults:{mimo:{base:'https://api.xiaomimimo.com/v1',model:'mimo-v2.5-pro'},deepseek:{base:'https://api.deepseek.com/v1',model:'deepseek-chat'},openai:{base:'https://api.openai.com/v1',model:'gpt-4o-mini'}},dbPorts:{mysql:3306,postgresql:5432,sqlserver:1433,oracle:1521,sqlite:0}};

async function init(){loadSettings();await checkHealth();await Promise.all([loadKnowledgeStats()]);checkDbStatus();loadHistoryList();bindEvents();syncAllUI();autoResizeTextarea();}
function loadSettings(){try{let s=JSON.parse(localStorage.getItem('erp_ai_settings')||'{}');if(s.provider)state.currentProvider=s.provider;state.apiKey=s.apiKey||'';state.apiBase=s.apiBase||'';state.model=s.model||'';}catch(e){}try{state.dbConfig=JSON.parse(localStorage.getItem('erp_db_config')||'null');}catch(e){state.dbConfig=null;}try{state.agentMode=localStorage.getItem('erp_agent_mode')!=='false';}catch(e){}}
function saveModel(){localStorage.setItem('erp_ai_settings',JSON.stringify({provider:state.currentProvider,apiKey:state.apiKey,apiBase:state.apiBase,model:state.model}));}
function saveDb(){state.dbConfig?localStorage.setItem('erp_db_config',JSON.stringify(state.dbConfig)):localStorage.removeItem('erp_db_config');}
function saveAgent(){localStorage.setItem('erp_agent_mode',String(state.agentMode));}
const HKEY='erp_conversations';

function saveHistory(){if(state.messages.length===0)return;let convs=loadHistory(),now=Date.now();let title=state.messages.find(m=>m.role==='user')?.content?.slice(0,30)||state.conversationTitle;let ex=convs.find(c=>c.id===state.conversationId);if(ex){ex.messages=state.messages;ex.title=title;ex.updatedAt=now;}else{convs.push({id:state.conversationId,title,messages:state.messages,createdAt:now,updatedAt:now});}convs.sort((a,b)=>b.updatedAt-a.updatedAt);localStorage.setItem(HKEY,JSON.stringify(convs.slice(0,10)));}
function loadHistory(){try{return JSON.parse(localStorage.getItem(HKEY)||'[]');}catch(e){return[];}}
function loadHistoryList(){let convs=loadHistory(),list=els.historyList;if(convs.length===0){list.innerHTML='<div class="history-empty">No history</div>';return;}list.innerHTML=convs.map(c=>`<div class="history-item ${c.id===state.conversationId?'active':''}" data-id="${c.id}"><span class="history-title">${escapeHtml(c.title)||'New Chat'}</span><span class="history-time">${timeAgo(c.updatedAt)}</span><span class="history-del" data-del="${c.id}">\u2715</span></div>`).join('');}
els.historyList.addEventListener('click',e=>{let delBtn=e.target.closest('.history-del'),item=e.target.closest('.history-item');if(delBtn){e.stopPropagation();deleteConversation(delBtn.dataset.del);}else if(item){restoreConversation(item.dataset.id);}});
function restoreConversation(id){let convs=loadHistory(),c=convs.find(x=>x.id===id);if(!c)return;state.conversationId=c.id;state.messages=c.messages;state.conversationTitle=c.title;els.chatMessages.innerHTML='';els.welcomeScreen.style.display='none';c.messages.forEach(m=>{addMessage(m.role,m.content,m.meta,false);});els.chatMessages.scrollTop=els.chatMessages.scrollHeight;loadHistoryList();}
function deleteConversation(id){let convs=loadHistory();convs=convs.filter(c=>c.id!==id);localStorage.setItem(HKEY,JSON.stringify(convs));if(state.conversationId===id){state.messages=[];state.conversationId=genUUID();els.chatMessages.innerHTML='';els.welcomeScreen.style.display='flex';}loadHistoryList();}
function newConversation(){saveHistory();state.messages=[];state.conversationId=genUUID();state.conversationTitle='New Chat';els.chatMessages.innerHTML='';els.welcomeScreen.style.display='flex';loadHistoryList();}

async function checkHealth(){try{await fetch(API_BASE+'/health');els.statusIndicator.className='status-dot online';updateStatusBar();}catch(e){els.statusIndicator.className='status-dot offline';els.statusText.textContent='Offline';}}
async function checkDbStatus(){try{let r=await fetch(API_BASE+'/database/status'),d=await r.json();state.dbConnected=d.connected;if(d.connected&&!state.dbConfig)state.dbConfig={db_type:d.db_type};}catch(e){state.dbConnected=false;}syncDbBadge();}
async function loadKnowledgeStats(){try{let r=await fetch(API_BASE+'/knowledge/stats');els.knowledgeCount.textContent='Docs: '+(await r.json()).total_documents;if(els.knowledgeCount.textContent.includes('0'))els.knowledgeCount.textContent='Docs: 0 (upload manuals)';}catch(e){els.knowledgeCount.textContent='Docs: offline';}}
function syncAllUI(){syncModelUI();syncDbUI();els.agentModeToggle.checked=state.agentMode;}
function syncModelUI(){els.providerSelect.value=state.currentProvider;els.apiKeyInput.value=state.apiKey;els.apiBaseInput.value=state.apiBase||(P.defaults[state.currentProvider]?.base||'');els.modelInput.value=state.model||(P.defaults[state.currentProvider]?.model||'');let icon=P.icons[state.currentProvider]||'',sn={mimo:'MiMo',deepseek:'DeepSeek',openai:'OpenAI'}[state.currentProvider]||state.currentProvider;els.currentModelBadge.textContent=icon+' '+sn;updateStatusBar();updateHeaderModel();}
function syncDbUI(){if(state.dbConfig){els.dbTypeSelect.value=state.dbConfig.db_type||'mysql';els.dbHostInput.value=state.dbConfig.host||'';els.dbPortInput.value=state.dbConfig.port||'';els.dbNameInput.value=state.dbConfig.database||'';els.dbUserInput.value=state.dbConfig.username||'';els.dbPassInput.value=state.dbConfig.password||'';els.dbPathInput.value=state.dbConfig.sqlite_path||'';}toggleDbFields();syncDbBadge();}
function syncDbBadge(){let m={mysql:'MySQL',postgresql:'PG',sqlserver:'MSSQL',oracle:'Oracle',sqlite:'SQLite'};els.dbStatusBadge.textContent=state.dbConnected?('\u{1F7E2} '+(m[state.dbConfig?.db_type]||'Connected')):'\u{1F534} Disconnected';}
function updateStatusBar(){let icon=P.icons[state.currentProvider]||'',name=P.names[state.currentProvider]||state.currentProvider;els.statusText.textContent='Online | '+icon+' '+name;}
function updateHeaderModel(){els.headerModel.textContent='- '+ (P.names[state.currentProvider]||state.currentProvider)+' | RAG';}

function bindEvents(){
els.openSettingsBtn.onclick=()=>{syncModelUI();els.settingsMsg.textContent='';openModal('settings-modal');};
els.closeSettingsModal.onclick=()=>closeModal('settings-modal');
els.cancelSettingsBtn.onclick=()=>closeModal('settings-modal');
els.settingsModal.onclick=e=>{if(e.target===els.settingsModal)closeModal('settings-modal');};
els.providerSelect.onchange=()=>{let d=P.defaults[els.providerSelect.value];if(d&&!els.apiBaseInput.dataset.edited)els.apiBaseInput.value=d.base;if(d&&!els.modelInput.dataset.edited)els.modelInput.value=d.model;};
els.apiBaseInput.oninput=()=>els.apiBaseInput.dataset.edited='1';
els.modelInput.oninput=()=>els.modelInput.dataset.edited='1';
els.toggleKeyBtn.onclick=()=>{let inp=els.apiKeyInput;inp.type=inp.type==='password'?'text':'password';els.toggleKeyBtn.textContent=inp.type==='password'?'\u{1F441}':'See';};
els.saveSettingsBtn.onclick=()=>{state.currentProvider=els.providerSelect.value;state.apiKey=els.apiKeyInput.value.trim();state.apiBase=els.apiBaseInput.value.trim();state.model=els.modelInput.value.trim();if(!state.apiKey){els.settingsMsg.textContent='API Key required';els.settingsMsg.className='settings-msg err';return;}saveModel();syncAllUI();closeModal('settings-modal');};
els.openDbBtn.onclick=()=>{syncDbUI();toggleDbFields();els.dbTestMsg.textContent='';openModal('db-modal');};
els.closeDbModal.onclick=()=>closeModal('db-modal');
els.cancelDbBtn.onclick=()=>closeModal('db-modal');
els.dbModal.onclick=e=>{if(e.target===els.dbModal)closeModal('db-modal');};
els.dbTypeSelect.onchange=toggleDbFields;
els.dbPortInput.oninput=()=>els.dbPortInput.dataset.edited='1';
els.dbTestBtn.onclick=handleTestDb;
els.saveDbBtn.onclick=handleSaveDb;
els.disconnectDbBtn.onclick=handleDisconnectDb;
els.agentModeToggle.onchange=()=>{state.agentMode=els.agentModeToggle.checked;saveAgent();};
els.sendBtn.onclick=sendMessage;
els.clearBtn.onclick=newConversation;
els.reloadSkillBtn.onclick=()=>{if(!state.dbConnected){alert('Connect database first');return;}if(!state.apiKey){alert('Configure AI model first');return;}if(!confirm('Re-analyze database and regenerate skills?'))return;generateSkill(0);};
els.userInput.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}};
els.userInput.oninput=autoResizeTextarea;
els.toggleSidebarBtn.onclick=()=>els.sidebar.classList.toggle('collapsed');
// Upload
els.uploadDocBtn.onclick=()=>{els.docFileInput.click();};
els.docFileInput.onchange=handleFileSelect;
els.uploadDropzone.onclick=()=>els.docFileInput.click();
els.uploadDropzone.ondragover=e=>{e.preventDefault();els.uploadDropzone.classList.add('drag-over');};
els.uploadDropzone.ondragleave=()=>els.uploadDropzone.classList.remove('drag-over');
els.uploadDropzone.ondrop=e=>{e.preventDefault();els.uploadDropzone.classList.remove('drag-over');handleFiles(e.dataTransfer.files);};
els.startUploadBtn.onclick=startUpload;
els.closeUploadModal.onclick=()=>closeModal('upload-modal');
els.cancelUploadBtn.onclick=()=>closeModal('upload-modal');
els.uploadModal.onclick=e=>{if(e.target===els.uploadModal)closeModal('upload-modal');};
els.closeSourcePanel.onclick=()=>{els.sourcePanel.style.display='none';};
els.closeChartModal.onclick=()=>closeModal('chart-modal');
els.chartModal.onclick=e=>{if(e.target===els.chartModal)closeModal('chart-modal');};
els.chartTypeSelect.onchange=()=>renderChart();
}

function openModal(id){$(id).style.display='flex';}
function closeModal(id){$(id).style.display='none';}
function toggleDbFields(){let isSqlite=els.dbTypeSelect.value==='sqlite';els.dbServerFields.style.display=isSqlite?'none':'block';els.dbSqliteField.style.display=isSqlite?'block':'none';if(!els.dbPortInput.dataset.edited)els.dbPortInput.value=P.dbPorts[els.dbTypeSelect.value]||'';}

function readDbForm(){let dt=els.dbTypeSelect.value;return dt==='sqlite'?{db_type:dt,sqlite_path:els.dbPathInput.value.trim()||':memory:',host:'',port:0,database:'',username:'',password:''}:{db_type:dt,host:els.dbHostInput.value.trim(),port:parseInt(els.dbPortInput.value)||P.dbPorts[dt]||3306,database:els.dbNameInput.value.trim(),username:els.dbUserInput.value.trim(),password:els.dbPassInput.value,sqlite_path:''};}
async function handleTestDb(){let cfg=readDbForm();els.dbTestMsg.textContent='Testing...';els.dbTestMsg.className='settings-msg';try{let r=await fetch(API_BASE+'/database/connect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cfg)}),d=await r.json();els.dbTestMsg.textContent=r.ok?('Connected! '+d.table_count+' tables'):('Error: '+(d.detail||'Failed'));els.dbTestMsg.className='settings-msg '+(r.ok?'ok':'err');if(r.ok){state.dbConfig=cfg;state.dbConnected=true;saveDb();syncDbBadge();}}catch(e){els.dbTestMsg.textContent='Error: '+e.message;els.dbTestMsg.className='settings-msg err';}}
async function handleSaveDb(){let cfg=readDbForm();try{let r=await fetch(API_BASE+'/database/connect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(cfg)});if(r.ok){let d=await r.json();state.dbConfig=cfg;state.dbConnected=true;saveDb();syncDbBadge();closeModal('db-modal');generateSkill(d.table_count);}else{let d=await r.json();els.dbTestMsg.textContent='Error: '+(d.detail||'Failed');els.dbTestMsg.className='settings-msg err';}}catch(e){els.dbTestMsg.textContent='Error: '+e.message;els.dbTestMsg.className='settings-msg err';}}
async function handleDisconnectDb(){await fetch(API_BASE+'/database/disconnect',{method:'DELETE'});state.dbConfig=null;state.dbConnected=false;saveDb();syncDbBadge();closeModal('db-modal');}

async function sendMessage(){let query=els.userInput.value.trim();if(!query||state.isStreaming)return;if(!state.apiKey){openModal('settings-modal');els.settingsMsg.textContent='Configure API Key first';els.settingsMsg.className='settings-msg err';return;}els.welcomeScreen.style.display='none';addMessage('user',query);els.userInput.value='';autoResizeTextarea();state.isStreaming=true;els.sendBtn.disabled=true;showTyping();try{let history=state.messages.slice(0,-1).map(m=>({role:m.role,content:m.content})),useAgent=state.agentMode&&state.dbConnected,endpoint=useAgent?API_BASE+'/agent/chat':API_BASE+'/chat',body={query,conversation_id:state.conversationId,history,provider:state.currentProvider,api_key:state.apiKey||undefined,api_base:state.apiBase||undefined,model:state.model||undefined,stream:false};if(useAgent&&state.dbConfig){body.use_agent=true;body.db_config=state.dbConfig;}let res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(120000)});if(!res.ok){let err=await res.json();throw new Error(err.detail||'Request failed');}let data=await res.json();hideTyping();addMessage('assistant',data.answer,{model:data.model_used,tokens:data.token_usage?.total_tokens||0,time:data.response_time_ms,sources:data.sources||[]});saveHistory();loadHistoryList();}catch(error){hideTyping();addMessage('assistant','Error: '+error.message);}finally{state.isStreaming=false;els.sendBtn.disabled=false;els.userInput.focus();}}

function addMessage(role,content,meta=null,pushState=true){if(pushState)state.messages.push({role,content,meta,timestamp:new Date()});let div=document.createElement('div');div.className='message '+role;div.innerHTML=`<div class="message-avatar">${role==='user'?'U':'AI'}</div><div class="message-content"><div class="message-bubble">${renderMd(content)}</div>${role==='assistant'&&meta?`<div class="message-meta"><span>${escapeHtml(meta.model||'')}</span> <span>${Math.round(meta.time||0)}ms</span> <span>${meta.tokens||0}T</span>${meta.sources?.length?`<button class="source-btn" data-sources='${escapeHtml(JSON.stringify(meta.sources))}'>Src(${meta.sources.length})</button>`:''}${hasTabularData(content)?`<button class="chart-btn" data-content='${escapeHtml(JSON.stringify(parseTable(content)))}'>Chart</button>`:''}</div>`:''}</div>`;els.chatMessages.appendChild(div);div.querySelector('.source-btn')?.addEventListener('click',function(){showSources(JSON.parse(this.dataset.sources));});div.querySelector('.chart-btn')?.addEventListener('click',function(){showChart(JSON.parse(this.dataset.content));});els.chatMessages.scrollTop=els.chatMessages.scrollHeight;}

let _chartData=null;
function hasTabularData(text){if(!text)return false;if(/\|.+\|/.test(text)&&text.includes('---'))return true;if(/<table/i.test(text))return true;let lines=text.split('\n').filter(l=>l.trim());if(lines.length>=3){let dataLines=lines.filter(l=>/\d/.test(l));return dataLines.length>=2;}return false;}
function parseTable(text){let mdLines=text.split('\n').filter(l=>l.trim().startsWith('|')&&!l.includes('---'));if(mdLines.length>=2){let headers=mdLines[0].split('|').map(s=>s.trim()).filter(Boolean),rows=[];for(let i=1;i<mdLines.length;i++){let vals=mdLines[i].split('|').map(s=>s.trim()).filter(Boolean);if(vals.length>=headers.length){let row={};headers.forEach((h,j)=>{let v=vals[j]||'';row[h]=isNaN(Number(v))||v===''?v:parseFloat(v);});rows.push(row);}}if(rows.length>0)return{headers,rows};}let lines=text.split('\n').filter(l=>l.trim()&&/\d/.test(l));if(lines.length>=2){let rows=lines.map((l,i)=>({name:'Row'+(i+1),value:parseFloat(l.replace(/[^0-9.]/g,''))||0}));return{headers:['name','value'],rows};}return null;}
function showChart(data){_chartData=data;openModal('chart-modal');setTimeout(()=>{renderChart();},300);}
function renderChart(){if(!_chartData||!els.chartContainer)return;let{headers,rows}=_chartData;if(!rows||rows.length===0)return;let type=els.chartTypeSelect.value,xCol=headers[0],yCol=headers[1]||headers[0];console.log('Chart:',{headers,rowCount:rows.length,xCol,yCol});let xData=rows.map(r=>String(r[xCol]??'')),yData=rows.map(r=>{let v=r[yCol];return typeof v==='number'?v:parseFloat(v)||0;});let existing=echarts.getInstanceByDom(els.chartContainer);if(existing)existing.dispose();let chart=echarts.init(els.chartContainer),option={tooltip:{trigger:type==='pie'?'item':'axis'},grid:{left:'3%',right:'4%',bottom:'15%',containLabel:true},xAxis:type==='pie'?undefined:{type:'category',data:xData,axisLabel:{rotate:xData.length>6?45:0,interval:0,fontSize:11}},yAxis:type==='pie'?undefined:{type:'value'},series:[{type,data:type==='pie'?rows.map(r=>({name:String(r[xCol]??''),value:parseFloat(r[yCol])||0})):yData,label:{show:true,position:'top',fontSize:10},itemStyle:{borderRadius:type==='bar'?[4,4,0,0]:0}}],color:['#6366f1','#06b6d4','#22c55e','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6']};chart.setOption(option);let rh=()=>chart.resize();window.addEventListener('resize',rh);els.chartModal._rh=rh;}
els.closeChartModal.addEventListener('click',()=>{if(els.chartModal._rh)window.removeEventListener('resize',els.chartModal._rh);closeModal('chart-modal');});

function showSources(sources){els.sourceContent.innerHTML='<h4>Sources</h4>'+sources.map((s,i)=>`<div class="source-item"><div class="source-header"><span class="source-label">#${i+1}</span><span class="source-name">${escapeHtml(s.source)}</span><span class="source-score">Score: ${(s.score*100).toFixed(1)}%</span></div><div class="source-text">${escapeHtml(s.content)}</div></div>`).join('');els.sourcePanel.style.display='flex';}

async function generateSkill(tableCount){if(!state.apiKey)return;let oldBtn=els.reloadSkillBtn?.textContent;if(els.reloadSkillBtn)els.reloadSkillBtn.textContent='Analyzing...';try{let r=await fetch(API_BASE+'/skill/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider:state.currentProvider,api_key:state.apiKey,api_base:state.apiBase||undefined,model:state.model||undefined}),signal:AbortSignal.timeout(300000)}),d=await r.json();if(r.ok){console.log('Skills generated:',d.table_count,'tables');if(els.reloadSkillBtn)els.reloadSkillBtn.textContent='Done';setTimeout(()=>{if(els.reloadSkillBtn)els.reloadSkillBtn.textContent='Refresh Skill';},3000);}else{alert('Failed: '+(d.detail||''));if(els.reloadSkillBtn)els.reloadSkillBtn.textContent=oldBtn||'Refresh Skill';}}catch(e){console.warn('Skill gen failed:',e.message);if(els.reloadSkillBtn)els.reloadSkillBtn.textContent=oldBtn||'Refresh Skill';}}

function genUUID(){return'conv_'+Date.now()+'_'+Math.random().toString(36).substr(2,9);}
function showTyping(){els.typingIndicator.style.display='block';els.chatMessages.scrollTop=els.chatMessages.scrollHeight;}
function hideTyping(){els.typingIndicator.style.display='none';}
function renderMd(text){if(!text)return'';let h=escapeHtml(text);h=h.replace(/```([\s\S]*?)```/g,'<pre><code>$1</code></pre>');h=h.replace(/`([^`]+)`/g,'<code>$1</code>');h=h.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');h=h.replace(/\n/g,'<br>');return h;}
function escapeHtml(text){let d=document.createElement('div');d.textContent=text;return d.innerHTML;}
function autoResizeTextarea(){let ta=els.userInput;ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,120)+'px';}
function timeAgo(ts){let diff=Date.now()-ts,mins=Math.floor(diff/60000);if(mins<1)return'just now';if(mins<60)return mins+'m ago';let hrs=Math.floor(mins/60);if(hrs<24)return hrs+'h ago';return Math.floor(hrs/24)+'d ago';}

// ---- Upload ----
let _pendingFiles=[];
function handleFileSelect(e){handleFiles(e.target.files);}
function handleFiles(files){if(!files||files.length===0)return;_pendingFiles=Array.from(files);renderFileList();openModal('upload-modal');els.startUploadBtn.disabled=false;}
function renderFileList(){els.uploadFileList.innerHTML=_pendingFiles.map((f,i)=>`<div class="upload-file-item"><span>${escapeHtml(f.name)}</span><span>${(f.size/1024).toFixed(1)} KB</span><span class="upload-remove" data-idx="${i}">\u2715</span></div>`).join('');els.uploadFileList.querySelectorAll('.upload-remove').forEach(el=>{el.onclick=e=>{e.stopPropagation();let i=parseInt(el.dataset.idx);_pendingFiles.splice(i,1);renderFileList();if(_pendingFiles.length===0)els.startUploadBtn.disabled=true;};});}
async function startUpload(){if(_pendingFiles.length===0)return;els.startUploadBtn.disabled=true;els.uploadMsg.textContent='Uploading '+_pendingFiles.length+' files...';els.uploadMsg.className='settings-msg';let ok=0,fail=0;for(let f of _pendingFiles){try{let fd=new FormData();fd.append('file',f);fd.append('module','general');let r=await fetch(API_BASE+'/knowledge/upload',{method:'POST',body:fd});if(r.ok){ok++;}else{fail++;}}catch(e){fail++;}}els.uploadMsg.textContent='Done: '+ok+' uploaded, '+fail+' failed';els.uploadMsg.className='settings-msg '+(fail===0?'ok':'err');_pendingFiles=[];els.uploadFileList.innerHTML='';els.startUploadBtn.disabled=true;loadKnowledgeStats();setTimeout(()=>closeModal('upload-modal'),1500);}
// ---- End Upload ----
document.addEventListener('DOMContentLoaded',init);

