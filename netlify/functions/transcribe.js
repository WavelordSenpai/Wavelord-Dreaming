<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Wavelord Dreaming</title>
<link rel="icon" href="icon.png">
<style>
*{box-sizing:border-box}
body{margin:0;background:#0a0a12;color:#fff;font-family:system-ui,sans-serif;padding:16px;padding-bottom:140px}
header{display:flex;align-items:center;gap:12px;padding:8px 0}
header h1{margin:0;font-size:26px;flex:1}
header h1 span{color:#b7a6ff}
#menuBtn{background:#222;border:1px solid #444;color:#fff;font-size:22px;width:48px;height:48px;border-radius:12px;cursor:pointer}
#sidebar{position:fixed;top:0;left:-280px;width:260px;height:100%;background:#171724;border-right:1px solid #b7a6ff;z-index:10000;padding:16px;transition:.3s}
#sidebar.open{left:0}
#sidebar button{display:block;width:100%;text-align:left;background:#222;border:1px solid #333;color:#fff;padding:12px;border-radius:10px;margin:8px 0;cursor:pointer;font-size:16px}
#sidebarOverlay{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;z-index:9999}
#sidebarOverlay.show{display:block}
.card{background:#171724;border:1px solid #2a2a3d;border-radius:16px;padding:16px;margin:14px 0}
.card h2{margin:0 0 10px}
textarea,input{width:100%;background:#0f0f1a;border:1px solid #333;color:#fff;border-radius:10px;padding:12px;font-size:16px}
textarea{min-height:130px}
button{background:#b7a6ff;color:#111;border:0;border-radius:999px;padding:12px 18px;font-weight:700;font-size:16px;cursor:pointer}
button.secondary{background:#222;color:#fff;border:1px solid #444}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}
.dream{background:#11111f;border:1px solid #2a2a3d;border-radius:12px;padding:12px;margin-top:10px}
.dream small{color:#b7a6ff}
#aiBox{background:#11111f;border-radius:12px;padding:12px;min-height:100px;white-space:pre-wrap;margin-top:10px}
#bubbleWrap{position:fixed;right:16px;bottom:16px;display:flex;flex-direction:column;gap:12px;z-index:9998;align-items:center}
.bubble{width:64px;height:64px;border-radius:50%;border:2px solid #b7a6ff;background:#111;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center}
.bubble img{width:100%;height:100%;object-fit:cover}
#aiPanel{position:fixed;left:12px;right:12px;bottom:96px;background:#171724;border:1px solid #b7a6ff;border-radius:16px;padding:14px;z-index:9997;display:none}
#aiPanel.open{display:block}
.status{color:#b7a6ff;margin:10px 0}
.uploadBox{border:2px dashed #b7a6ff;border-radius:12px;padding:14px;text-align:center;margin-top:12px;background:#11111f}
.fileInfo{color:#aaa;font-size:14px;margin-top:8px}
/* SUBTLE MODE INDICATOR - this is the new part */
#modeBadge{font-size:11px;color:#aaa;display:flex;align-items:center;gap:6px;margin:2px 0 8px;opacity:.85}
#modeDot{width:8px;height:8px;border-radius:50%;background:#888;display:inline-block}
#modeBadge.online #modeDot{background:#4ade80;box-shadow:0 0 6px #4ade80}
#modeBadge.offline #modeDot{background:#fbbf24;box-shadow:0 0 6px #fbbf24}
#modeBadge.thinking #modeDot{background:#b7a6ff}
</style>
</head>
<body>
<div id="sidebarOverlay"></div>
<div id="sidebar">
<h2>☰ Menu</h2>
<button onclick="showSection('all')">🌙 All Dreams</button>
<button onclick="showSection('voice')">🎙️ Voice Notes</button>
<button onclick="showSection('text')">📝 Text Notes</button>
<button onclick="showSection('ai')">✨ Ask Dream AI</button>
<button onclick="closeMenu()" style="background:#b7a6ff;color:#111">Close Menu</button>
</div>
<header><button id="menuBtn">☰</button><h1>Wavelord <span>Dreaming</span></h1></header>
<!-- SUBTLE INDICATOR - tells person which engine is being used -->
<div id="modeBadge"><span id="modeDot"></span><span id="modeText">Ready</span></div>
<p style="color:#aaa;margin-top:0">Record, Upload, Transcribe, Save. Find it anytime. Free.</p>
<div class="card">
<h2>🎙️ Voice Dream - 2 Ways</h2>
<p style="color:#aaa">Way 1: Record live | Way 2: Upload existing voice note</p>
<div class="row"><button id="recBtn">🎙️ Start Recording</button><button class="secondary" id="stopBtn">⏹️ Stop & Transcribe</button></div>
<div class="status" id="recStatus">Not recording</div>
<audio id="audioPlay" controls style="width:100%;display:none"></audio>
<div class="uploadBox"><b>📂 Upload Existing Voice Note</b><p style="color:#aaa;margin:6px 0">WhatsApp voice note, mp3, m4a, wav, ogg, webm</p><input type="file" id="fileInput" accept="audio/*,.mp3,.m4a,.wav,.ogg,.opus,.webm,.aac,.mp4" style="border:0;background:transparent"><div class="fileInfo" id="fileInfo">No file chosen yet</div><div class="row" style="justify-content:center"><button id="uploadTranscribeBtn">📝 Transcribe Uploaded File</button></div></div>
<div class="row"><button class="secondary" id="transcribeBtn">📝 Transcribe Into Text</button><button id="saveVoiceBtn">💾 Save Voice Note</button></div>
</div>
<div class="card"><h2>📖 Dream Diary - Text Form</h2><input id="dreamTitle" placeholder="Dream title"><textarea id="dreamText" placeholder="Your dream will appear here as TEXT after you record OR upload..."></textarea><div class="row"><button id="saveTextBtn">💾 Save Text / Save Notes</button><button class="secondary" id="askAiBtn">✨ Ask Dream AI</button></div><p style="color:#888;font-size:14px">Every save gets accurate date + time stamp automatically.</p></div>
<div class="card" id="sec-all"><h2>🌙 My Dreams - Menu Access</h2><div id="dreamList"></div></div>
<div class="card" id="sec-ai"><h2>✨ Dream AI</h2><div id="aiBox">Ask me about your dream - meaning, symbols, feelings.</div><div class="row"><input id="aiInput" placeholder="Ask about this dream..."><button id="aiSend">Send</button></div></div>
<div id="bubbleWrap"><div class="bubble" id="aiBubble"><img src="pillow.png" alt="Dream AI"></div><div class="bubble" id="moonBubble"><img src="moon.png" alt="Minimize"></div></div>
<div id="aiPanel"><b>🌙 Dream AI</b><p style="color:#aaa">Tell me more and I will understand your dreams better.</p><div class="row"><button id="panelAsk">Ask AI About Last Dream</button><button class="secondary" id="panelClose">Close</button></div></div>
<script>
let dreams = JSON.parse(localStorage.getItem('wavelord_dreams')||'[]');
let lastBlob=null, lastFile=null, lastFileName='dream.webm', mediaRecorder=null, chunks=[];
let currentFilter='all';
let speechRec=null, speechText='';
const $=id=>document.getElementById(id);
// SUBTLE INDICATOR LOGIC
function setMode(mode, text){
  const badge=$('modeBadge'); badge.className=''; badge.id='modeBadge';
  badge.classList.add(mode);
  $('modeText').textContent=text;
}
setMode('','Ready');
function stamp(){ return new Date().toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}); }
function render(){
  let list = dreams;
  if(currentFilter==='voice') list = dreams.filter(d=>d.type==='voice');
  if(currentFilter==='text') list = dreams.filter(d=>d.type==='text');
  const el=$('dreamList');
  el.innerHTML = list.length ? '' : '<p style="color:#888">No notes here yet.</p>';
  list.slice().reverse().forEach(d=>{
    const div=document.createElement('div'); div.className='dream';
    div.innerHTML='<b>'+(d.title||'Untitled')+'</b> <span>'+(d.type==='voice'?'🎙️ Voice':'📝 Text')+'</span> '+(d.fileName?'<span>📂 '+d.fileName+'</span>':'')+'<br><small>🕒 '+d.date+'</small><p>'+(d.text||'')+'</p><div class="row"><button class="secondary" onclick="askAI(\'Interpret this dream: '+(d.text||'').replace(/`/g,'').replace(/'/g,'')+'\')">Interpret</button></div>';
    el.appendChild(div);
  });
}
render();
function showSection(f){ currentFilter=f; render(); closeMenu(); document.getElementById('sec-all').scrollIntoView({behavior:'smooth'}); }
function closeMenu(){ $('sidebar').classList.remove('open'); $('sidebarOverlay').classList.remove('show'); }
$('menuBtn').onclick=()=>{ $('sidebar').classList.add('open'); $('sidebarOverlay').classList.add('show'); };
$('sidebarOverlay').onclick=closeMenu;
function blobToBase64(blob){ return new Promise((resolve,reject)=>{ const r=new FileReader(); r.onload=()=>resolve(r.result.split(',')[1]); r.onerror=reject; r.readAsDataURL(blob); }); }
function startBrowserSpeech(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR) return false;
  speechText=''; speechRec=new SR(); speechRec.continuous=true; speechRec.interimResults=true; speechRec.lang='en-US';
  speechRec.onresult=(e)=>{ let t=''; for(let i=0;i<e.results.length;i++) t+=e.results[i][0].transcript; speechText=t; $('dreamText').value=t; };
  try{ speechRec.start(); return true; }catch(e){ return false; }
}
function stopBrowserSpeech(){ if(speechRec){ try{ speechRec.stop(); }catch(e){} } }
async function transcribeBlob(blob, fileName, useFallbackText){
  if(!blob && !useFallbackText) return alert('Record or Upload first');
  setMode('thinking','Transcribing…');
  $('recStatus').textContent='📝 Transcribing into TEXT... please wait';
  try{
    const audioBase64 = await blobToBase64(blob);
    const res = await fetch('/.netlify/functions/transcribe',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ audioBase64, filename: fileName || 'dream.webm' }) });
    const j = await res.json();
    const text = j.text || j.answer || j.reply || '';
    if(text){
      $('dreamText').value=text;
      // ONLINE version - your built version
      setMode('online','● Online • Groq Whisper');
      $('recStatus').textContent='✅ Done - Here is your TEXT form below. Edit then Save.';
      return;
    }
    throw new Error(j.error||'No text');
  }catch(e){
    if(speechText){
      $('dreamText').value=speechText;
      // OFFLINE / PHONE version - instead of online
      setMode('offline','● Phone • Offline transcription');
      $('recStatus').textContent='✅ Done via phone (offline) - Edit then Save.';
      return;
    }
    setMode('offline','● Phone • Offline - transcription failed');
    $('recStatus').textContent='❌ Transcribe error: '+e.message;
  }
}
$('recBtn').onclick=async()=>{
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    mediaRecorder=new MediaRecorder(stream); chunks=[];
    mediaRecorder.ondataavailable=e=>chunks.push(e.data);
    mediaRecorder.onstop=()=>{ lastBlob=new Blob(chunks,{type:'audio/webm'}); lastFile=null; lastFileName='dream.webm'; const url=URL.createObjectURL(lastBlob); const a=$('audioPlay'); a.src=url; a.style.display='block'; stopBrowserSpeech(); transcribeBlob(lastBlob, lastFileName, true); };
    mediaRecorder.start(); startBrowserSpeech(); setMode('thinking','Listening…'); $('recStatus').textContent='🔴 Recording... speak your dream now';
  }catch(e){ alert('Mic permission needed'); }
};
$('stopBtn').onclick=()=>{ if(mediaRecorder) mediaRecorder.stop(); };
$('transcribeBtn').onclick=()=>transcribeBlob(lastBlob, lastFileName, true);
$('fileInput').onchange=(e)=>{
  const f=e.target.files[0]; if(!f) return;
  lastFile=f; lastBlob=f; lastFileName=f.name;
  $('fileInfo').textContent='📂 Loaded: '+f.name+' - '+(f.size/1024).toFixed(0)+' KB';
  const url=URL.createObjectURL(f); const a=$('audioPlay'); a.src=url; a.style.display='block';
  $('recStatus').textContent='📂 File loaded. Transcribing now...';
  transcribeBlob(f, f.name, false);
};
$('uploadTranscribeBtn').onclick=()=>transcribeBlob(lastBlob, lastFileName, false);
$('saveVoiceBtn').onclick=()=>{
  if(!$('dreamText').value.trim() && !lastBlob) return alert('Record or Upload first');
  dreams.push({title:$('dreamTitle').value||'Voice Dream',text:$('dreamText').value||'[Voice Note]',date:stamp(),type:'voice',fileName:lastFileName});
  localStorage.setItem('wavelord_dreams',JSON.stringify(dreams)); render(); alert('Voice Note Saved - '+stamp());
};
$('saveTextBtn').onclick=()=>{
  if(!$('dreamText').value.trim()) return alert('Write or transcribe first');
  dreams.push({title:$('dreamTitle').value||'Text Dream',text:$('dreamText').value,date:stamp(),type:'text',fileName:lastFileName});
  localStorage.setItem('wavelord_dreams',JSON.stringify(dreams)); $('dreamTitle').value=''; $('dreamText').value=''; render(); alert('Text Saved - '+stamp());
};
async function askAI(prompt){
  setMode('thinking','Dream AI • Online');
  $('aiBox').textContent='Dream AI is thinking...';
  try{
    const r=await fetch('/.netlify/functions/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});
    const j=await r.json(); $('aiBox').textContent=j.reply||j.text||j.answer||JSON.stringify(j); setMode('online','● Online • Groq');
  }catch(e){ $('aiBox').textContent='AI could not connect.'; setMode('offline','● Phone • Offline'); }
}
$('askAiBtn').onclick=()=>askAI('Interpret this dream and explain symbols: '+$('dreamText').value);
$('aiSend').onclick=()=>{ const v=$('aiInput').value; if(v) askAI(v); };
$('panelAsk').onclick=()=>{ if(dreams.length) askAI('Interpret this dream: '+dreams[dreams.length-1].text); $('aiPanel').classList.remove('open'); };
$('aiBubble').onclick=()=>$('aiPanel').classList.toggle('open');
$('moonBubble').onclick=()=>{ if(confirm('Minimize?')) window.location.href='wavelord://home'; };
$('panelClose').onclick=()=>$('aiPanel').classList.remove('open');
</script>
</body>
</html>
