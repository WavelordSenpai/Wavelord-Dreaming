(function () {
  'use strict';

  const DREAMS_KEY = 'wavelord_dreams_v2';
  const DELETED_KEY = 'wavelord_deleted_ids_v2';
  const SYMBOL_NOTES_KEY = 'wavelord_symbol_notes_v1';
  const BUBBLE_POS_KEY = 'wavelord_bubble_pos_v4';

  const params = new URLSearchParams(window.location.search);
  const isAndroidOverlay = params.get('mode') === 'mini' || params.get('overlay') === '1' || Boolean(window.__forceMini);
  if (isAndroidOverlay) {
    document.body.classList.add('mini-mode');
  }

  // Register Service Worker for offline support on http/https
  if ('serviceWorker' in navigator && window.location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  // Absolute API_BASE fallback for APK / file:// / capacitor://
  function isNativeShell() {
    const proto = window.location.protocol;
    if (proto === 'file:' || proto === 'capacitor:') return true;
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
      return true;
    }
    return false;
  }

  const API_BASE = isNativeShell()
    ? (window.WAVELORD_API_BASE || 'https://wavelord-dreaming.netlify.app')
    : '';

  function fnUrl(name) {
    return `${API_BASE}/.netlify/functions/${name}`;
  }

  async function fetchWithTimeout(url, options, timeoutMs = 15000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...(options || {}), signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  // ================= STATE =================
  let dreams = loadLocalJSON(DREAMS_KEY, []);
  let deletedIds = loadLocalJSON(DELETED_KEY, []);
  let symbolNotes = loadLocalJSON(SYMBOL_NOTES_KEY, {});
  let currentTab = 'journal';
  let currentView = 'list';
  let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let selectedCalendarDate = '';
  let pendingDeleteId = null;
  let chatHistory = [];
  let bubbleHistory = [];
  let lastDeletedBackup = null;
  let toastTimer = null;

  // Modal form state
  let formMood = 3;
  let formSleep = 3;

  // Recording state
  let mediaRecorder = null;
  let audioChunks = [];
  let isRecording = false;
  let recordTimer = null;
  let recordSeconds = 0;
  let activeBubbleRec = false;

  // Symbol dictionary state (loaded by letter from data/dreams/index.json)
  let letterIndex = [];
  let loadedLetters = {};
  let activeLetter = '';
  let activeSymbolTerm = '';

  // ================= DOM =================
  const appShell = document.getElementById('appShell');
  const syncLabel = document.getElementById('syncLabel');
  const holdSpeakBtn = document.getElementById('holdSpeakBtn');
  const holdSpeakIcon = document.getElementById('holdSpeakIcon');
  const holdSpeakText = document.getElementById('holdSpeakText');
  const captureStatus = document.getElementById('captureStatus');
  const dreamSearchInput = document.getElementById('dreamSearchInput');
  const listViewBtn = document.getElementById('listViewBtn');
  const calViewBtn = document.getElementById('calViewBtn');
  const calendarSection = document.getElementById('calendarSection');
  const calMonthTitle = document.getElementById('calMonthTitle');
  const calGrid = document.getElementById('calGrid');
  const calDayFilterRow = document.getElementById('calDayFilterRow');
  const calSelectedLabel = document.getElementById('calSelectedLabel');
  const dreamListEl = document.getElementById('dreamList');

  const dreamModal = document.getElementById('dreamModal');
  const dreamForm = document.getElementById('dreamForm');
  const entryIdEl = document.getElementById('entryId');
  const entryDateEl = document.getElementById('entryDate');
  const entryWakeTimeEl = document.getElementById('entryWakeTime');
  const entryTitleEl = document.getElementById('entryTitle');
  const entryTextEl = document.getElementById('entryText');
  const entryLucidityEl = document.getElementById('entryLucidity');
  const lucidityValLabel = document.getElementById('lucidityValLabel');

  const pillowChatLog = document.getElementById('pillowChatLog');
  const pillowChatInput = document.getElementById('pillowChatInput');

  const symbolsGrid = document.getElementById('symbolsGrid');
  const symbolSearchInput = document.getElementById('symbolSearchInput');
  const symbolLetterBar = document.getElementById('symbolLetterBar');
  const symbolRangeBadge = document.getElementById('symbolRangeBadge');
  const symbolModal = document.getElementById('symbolModal');

  const dreamBubbleWrap = document.getElementById('dreamBubbleWrap');
  const bubbleOrbBtn = document.getElementById('bubbleOrbBtn');
  const bubbleAiPanel = document.getElementById('bubbleAiPanel');
  const bubbleAiLog = document.getElementById('bubbleAiLog');
  const bubbleAiInput = document.getElementById('bubbleAiInput');
  const bubbleMicBtn = document.getElementById('bubbleMicBtn');

  const toastBar = document.getElementById('toastBar');

  // ================= HELPERS =================
  function loadLocalJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveLocalJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function nowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, actionLabel, actionFn) {
    clearTimeout(toastTimer);
    toastBar.innerHTML = `<span>${escapeHtml(message)}</span>`;
    if (actionLabel && actionFn) {
      const btn = document.createElement('button');
      btn.className = 'action-btn';
      btn.style.minHeight = '34px';
      btn.style.padding = '4px 10px';
      btn.textContent = actionLabel;
      btn.onclick = () => {
        toastBar.classList.add('hidden');
        actionFn();
      };
      toastBar.appendChild(btn);
    }
    toastBar.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      toastBar.classList.add('hidden');
    }, 4200);
  }

  function autoTitleFromText(text) {
    const clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean) return 'Voice Dream';
    const firstSentence = clean.split(/[.!?]/)[0].trim();
    return (firstSentence.length > 48 ? firstSentence.slice(0, 45) + '...' : firstSentence) || 'Dream Entry';
  }

  function formatDreamDate(dateStr, wakeTime) {
    try {
      const [y, m, d] = String(dateStr).split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      const label = dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
      return wakeTime ? `${label} • Woke ${wakeTime}` : label;
    } catch {
      return dateStr;
    }
  }

  function buildJournalContext(limit = 20) {
    const sorted = [...dreams].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, limit);
    if (!sorted.length) return 'No dream entries saved yet.';
    return sorted
      .map((d, idx) => {
        return `#${idx + 1} [${d.date || ''} ${d.wakeTime || ''}] "${d.title || 'Untitled'}" (Mood ${d.mood}/5, Sleep ${d.sleepQuality}/5, Lucidity ${d.lucidity}%): ${d.text || ''}`;
      })
      .join('\n');
  }

  // ================= BACKEND SYNC =================
  async function syncWithBackend() {
    saveLocalJSON(DREAMS_KEY, dreams);
    saveLocalJSON(DELETED_KEY, deletedIds);
    if (!navigator.onLine || isNativeShell() || window.location.protocol.indexOf('http') !== 0) {
      syncLabel.textContent = 'Saved on device';
      return;
    }
    try {
      syncLabel.textContent = 'Syncing...';
      const res = await fetch('/api/dreams/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dreams, deletedIds })
      });
      if (!res.ok) throw new Error('Sync failed');
      const data = await res.json();
      if (Array.isArray(data.dreams)) {
        dreams = data.dreams;
        deletedIds = [];
        saveLocalJSON(DREAMS_KEY, dreams);
        saveLocalJSON(DELETED_KEY, []);
        renderDreams();
        renderCalendar();
      }
      syncLabel.textContent = `${dreams.length} dream${dreams.length === 1 ? '' : 's'} synced`;
    } catch {
      syncLabel.textContent = 'Saved on device';
    }
  }

  async function saveDreamToBackend(dream) {
    saveLocalJSON(DREAMS_KEY, dreams);
    if (!navigator.onLine || isNativeShell() || window.location.protocol.indexOf('http') !== 0) {
      syncLabel.textContent = 'Saved on device';
      return;
    }
    try {
      await fetch('/api/dreams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dream)
      });
      syncLabel.textContent = `${dreams.length} dream${dreams.length === 1 ? '' : 's'} synced`;
    } catch {
      syncLabel.textContent = 'Saved on device';
    }
  }

  async function deleteDreamOnBackend(id) {
    if (!deletedIds.includes(id)) deletedIds.push(id);
    saveLocalJSON(DREAMS_KEY, dreams);
    saveLocalJSON(DELETED_KEY, deletedIds);
    if (!navigator.onLine || isNativeShell() || window.location.protocol.indexOf('http') !== 0) return;
    try {
      const res = await fetch(`/api/dreams/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        deletedIds = deletedIds.filter((x) => x !== id);
        saveLocalJSON(DELETED_KEY, deletedIds);
      }
    } catch {}
  }

  window.addEventListener('online', () => {
    syncWithBackend();
    syncSymbolNotes();
  });
  window.addEventListener('offline', () => {
    syncLabel.textContent = 'Offline (Saved locally)';
  });

  // ================= NAVIGATION TABS =================
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      currentTab = tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('tab-journal').classList.toggle('hidden', tab !== 'journal');
      document.getElementById('tab-pillow').classList.toggle('hidden', tab !== 'pillow');
      document.getElementById('tab-symbols').classList.toggle('hidden', tab !== 'symbols');
    });
  });

  // ================= VIEW TOGGLE =================
  listViewBtn.addEventListener('click', () => {
    currentView = 'list';
    listViewBtn.classList.add('active');
    calViewBtn.classList.remove('active');
    calendarSection.classList.add('hidden');
    selectedCalendarDate = '';
    renderDreams();
  });

  calViewBtn.addEventListener('click', () => {
    currentView = 'calendar';
    calViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    calendarSection.classList.remove('hidden');
    renderCalendar();
    renderDreams();
  });

  document.getElementById('calPrevBtn').addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    renderCalendar();
  });

  document.getElementById('calNextBtn').addEventListener('click', () => {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    renderCalendar();
  });

  document.getElementById('calClearDayBtn').addEventListener('click', () => {
    selectedCalendarDate = '';
    renderCalendar();
    renderDreams();
  });

  dreamSearchInput.addEventListener('input', () => {
    renderDreams();
  });

  // ================= HOLD TO SPEAK (BIG BUTTON) =================
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function transcribeAudioDataUrl(dataUrl) {
    const res = await fetchWithTimeout(fnUrl('transcribe'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audio: dataUrl })
    }, 15000);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Transcription failed');
    }
    return String(data.text || '').trim();
  }

  let activeVoiceSource = null;

  async function ensureMicPermission() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      captureStatus.textContent = 'Microphone unavailable in this browser. Please type manually.';
      return false;
    }
    try {
      captureStatus.textContent = 'Requesting microphone permission...';
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      captureStatus.textContent = '✓ Microphone permission granted! Hold button to record.';
      const grantBtn = document.getElementById('grantMicBtn');
      if (grantBtn) grantBtn.style.display = 'none';
      showToast('Microphone ready');
      return true;
    } catch {
      captureStatus.textContent = 'Microphone permission needed to record. Please allow access in browser settings.';
      const grantBtn = document.getElementById('grantMicBtn');
      if (grantBtn) grantBtn.style.display = 'inline-flex';
      return false;
    }
  }

  async function startVoiceCapture(source) {
    if (isRecording) {
      stopVoiceCapture();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (source === 'bubble') {
        bubbleAiLog.textContent = 'Microphone not supported here. Type your message below.';
      } else {
        captureStatus.textContent = 'Microphone unavailable here — use Type Manually.';
      }
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const grantBtn = document.getElementById('grantMicBtn');
      if (grantBtn) grantBtn.style.display = 'none';

      audioChunks = [];
      const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const supportedMime = mimeCandidates.find((m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m));
      mediaRecorder = supportedMime ? new MediaRecorder(stream, { mimeType: supportedMime }) : new MediaRecorder(stream);

      activeVoiceSource = source;
      isRecording = true;
      recordSeconds = 0;

      if (source === 'bubble') {
        bubbleMicBtn.classList.add('recording');
        bubbleAiLog.textContent = 'Listening... Tap 🎙️ to finish & send.';
      } else if (source === 'pillowTab') {
        const tabMic = document.getElementById('pillowTabMicBtn');
        if (tabMic) tabMic.classList.add('recording');
        pillowChatInput.placeholder = 'Listening... Tap 🎙️ when finished.';
      } else {
        holdSpeakBtn.classList.add('recording');
        holdSpeakIcon.textContent = '●';
        holdSpeakText.textContent = 'Listening... 0s (Release to Save)';
        captureStatus.textContent = 'Speak your dream clearly, then release.';
      }

      clearInterval(recordTimer);
      recordTimer = setInterval(() => {
        recordSeconds += 1;
        if (activeVoiceSource === 'journal') {
          holdSpeakText.textContent = `Listening... ${recordSeconds}s (Release to Save)`;
        }
      }, 1000);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        clearInterval(recordTimer);
        stream.getTracks().forEach((t) => t.stop());
        const finishedSource = activeVoiceSource;
        isRecording = false;
        activeVoiceSource = null;

        bubbleMicBtn.classList.remove('recording');
        const tabMic = document.getElementById('pillowTabMicBtn');
        if (tabMic) tabMic.classList.remove('recording');
        holdSpeakBtn.classList.remove('recording');
        holdSpeakIcon.textContent = '🎙️';
        holdSpeakText.textContent = 'Hold To Speak';

        if (!audioChunks.length) return;
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        const dataUrl = await blobToDataUrl(blob);

        if (finishedSource === 'bubble') {
          await handleBubbleVoiceAudio(dataUrl);
        } else if (finishedSource === 'pillowTab') {
          await handlePillowTabVoiceAudio(dataUrl);
        } else {
          await handleJournalVoiceAudio(dataUrl);
        }
      };

      mediaRecorder.start();
    } catch {
      isRecording = false;
      captureStatus.textContent = 'Microphone permission needed to record.';
      const grantBtn = document.getElementById('grantMicBtn');
      if (grantBtn) grantBtn.style.display = 'inline-flex';
    }
  }

  async function handlePillowTabVoiceAudio(dataUrl) {
    pillowChatInput.placeholder = 'Transcribing voice...';
    try {
      const text = await transcribeAudioDataUrl(dataUrl);
      if (text) {
        pillowChatInput.value = text;
        await sendPillowMessage(text);
      } else {
        showToast('No speech detected');
      }
    } catch (err) {
      showToast(err.message || 'Could not transcribe speech');
    } finally {
      pillowChatInput.placeholder = 'Ask Pillow about your dreams...';
    }
  }

  function stopVoiceCapture() {
    if (!isRecording || !mediaRecorder) return;
    try {
      if (mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
    } catch {}
  }

  async function handleJournalVoiceAudio(dataUrl) {
    holdSpeakBtn.classList.add('transcribing');
    holdSpeakText.textContent = 'Transcribing Dream...';
    captureStatus.textContent = 'Transcribing your voice via Groq...';

    let text = '';
    let needsTranscription = false;
    let transcribeErr = '';

    try {
      text = await transcribeAudioDataUrl(dataUrl);
    } catch (err) {
      needsTranscription = true;
      transcribeErr = err.message || 'Offline or transcription key missing';
    }

    const now = Date.now();
    const dream = {
      id: String(now),
      date: todayStr(),
      wakeTime: nowTimeStr(),
      title: text ? autoTitleFromText(text) : `Voice Dream (${nowTimeStr()})`,
      text: text || '(Voice recording saved — tap Retry Transcribe when online)',
      mood: 3,
      sleepQuality: 3,
      lucidity: 0,
      aiAnalysis: '',
      audio: dataUrl.length < 2500000 ? dataUrl : '',
      needsTranscription,
      createdAt: now,
      updatedAt: now
    };

    dreams.unshift(dream);
    await saveDreamToBackend(dream);
    renderDreams();
    renderCalendar();

    holdSpeakBtn.classList.remove('transcribing');
    holdSpeakText.textContent = 'Hold To Speak';

    if (needsTranscription) {
      captureStatus.textContent = `Saved audio locally (${transcribeErr}).`;
      showToast('Voice recording saved on device');
    } else {
      captureStatus.textContent = 'Dream transcribed and saved!';
      showToast('Dream saved', 'Edit Details', () => openDreamModal(dream.id));
    }
  }

  holdSpeakBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    startVoiceCapture('journal');
  });

  window.addEventListener('pointerup', () => {
    if (isRecording && !activeBubbleRec) stopVoiceCapture();
    if (isRecording && activeBubbleRec) stopVoiceCapture();
  });

  window.addEventListener('pointercancel', () => {
    if (isRecording) stopVoiceCapture();
  });

  // ================= MANUAL / EDIT MODAL =================
  function setScale(groupEl, val) {
    groupEl.querySelectorAll('.scale-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.val) === Number(val));
    });
  }

  document.getElementById('moodScale').addEventListener('click', (e) => {
    const btn = e.target.closest('.scale-btn');
    if (!btn) return;
    formMood = Number(btn.dataset.val);
    setScale(document.getElementById('moodScale'), formMood);
  });

  document.getElementById('sleepScale').addEventListener('click', (e) => {
    const btn = e.target.closest('.scale-btn');
    if (!btn) return;
    formSleep = Number(btn.dataset.val);
    setScale(document.getElementById('sleepScale'), formSleep);
  });

  entryLucidityEl.addEventListener('input', () => {
    lucidityValLabel.textContent = `${entryLucidityEl.value}%`;
  });

  function openDreamModal(editId) {
    const existing = editId ? dreams.find((d) => String(d.id) === String(editId)) : null;
    document.getElementById('dreamModalTitle').textContent = existing ? 'Edit Dream Entry' : 'New Dream Entry';
    entryIdEl.value = existing ? existing.id : '';
    entryDateEl.value = existing ? existing.date : (selectedCalendarDate || todayStr());
    entryWakeTimeEl.value = existing ? existing.wakeTime : nowTimeStr();
    entryTitleEl.value = existing ? existing.title : '';
    entryTextEl.value = existing ? existing.text : '';
    formMood = existing ? Number(existing.mood || 3) : 3;
    formSleep = existing ? Number(existing.sleepQuality || 3) : 3;
    const lucidity = existing ? Number(existing.lucidity || 0) : 0;

    setScale(document.getElementById('moodScale'), formMood);
    setScale(document.getElementById('sleepScale'), formSleep);
    entryLucidityEl.value = lucidity;
    lucidityValLabel.textContent = `${lucidity}%`;

    dreamModal.classList.remove('hidden');
    setTimeout(() => entryTitleEl.focus(), 40);
  }

  function closeDreamModalFn() {
    dreamModal.classList.add('hidden');
  }

  document.getElementById('typeManualBtn').addEventListener('click', () => openDreamModal(null));
  document.getElementById('closeDreamModal').addEventListener('click', closeDreamModalFn);
  document.getElementById('cancelDreamModal').addEventListener('click', closeDreamModalFn);

  dreamForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = entryIdEl.value || String(Date.now());
    const now = Date.now();
    const text = entryTextEl.value.trim();
    const title = entryTitleEl.value.trim() || autoTitleFromText(text);
    const existingIdx = dreams.findIndex((d) => String(d.id) === String(id));
    const existing = existingIdx >= 0 ? dreams[existingIdx] : null;

    const saved = {
      id,
      date: entryDateEl.value || todayStr(),
      wakeTime: entryWakeTimeEl.value || nowTimeStr(),
      title,
      text,
      mood: formMood,
      sleepQuality: formSleep,
      lucidity: Number(entryLucidityEl.value || 0),
      aiAnalysis: existing ? existing.aiAnalysis : '',
      audio: existing ? existing.audio : '',
      needsTranscription: false,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };

    if (existingIdx >= 0) {
      dreams[existingIdx] = saved;
    } else {
      dreams.unshift(saved);
    }

    await saveDreamToBackend(saved);
    closeDreamModalFn();
    renderDreams();
    renderCalendar();
    showToast(existingIdx >= 0 ? 'Dream updated' : 'Dream saved');
  });

  // ================= RENDER CALENDAR & LIST =================
  function renderCalendar() {
    const y = calendarMonth.getFullYear();
    const m = calendarMonth.getMonth();
    calMonthTitle.textContent = calendarMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

    const countsByDate = {};
    for (const d of dreams) {
      if (d.date) countsByDate[d.date] = (countsByDate[d.date] || 0) + 1;
    }

    const firstDay = new Date(y, m, 1).getDay();
    const totalDays = new Date(y, m + 1, 0).getDate();
    calGrid.innerHTML = '';

    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'cal-day empty';
      calGrid.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const count = countsByDate[dateStr] || 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day' + (count ? ' has-dream' : '') + (selectedCalendarDate === dateStr ? ' selected' : '');
      btn.innerHTML = `<span>${day}</span>${count ? `<span class="cal-dot">● ${count}</span>` : ''}`;
      btn.addEventListener('click', () => {
        selectedCalendarDate = selectedCalendarDate === dateStr ? '' : dateStr;
        renderCalendar();
        renderDreams();
      });
      calGrid.appendChild(btn);
    }

    if (selectedCalendarDate) {
      calDayFilterRow.classList.remove('hidden');
      calSelectedLabel.textContent = `Showing dreams for ${selectedCalendarDate}`;
    } else {
      calDayFilterRow.classList.add('hidden');
    }
  }

  const MOOD_LABELS = { 1: 'Heavy', 2: 'Uneasy', 3: 'Neutral', 4: 'Warm', 5: 'Peaceful' };
  const SLEEP_LABELS = { 1: 'Broken', 2: 'Light', 3: 'Okay', 4: 'Rested', 5: 'Deep' };

  function renderDreams() {
    const q = dreamSearchInput.value.trim().toLowerCase();
    const sorted = [...dreams].sort((a, b) => {
      const dateCmp = String(b.date || '').localeCompare(String(a.date || ''));
      if (dateCmp !== 0) return dateCmp;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    const filtered = sorted.filter((d) => {
      if (currentView === 'calendar' && selectedCalendarDate && d.date !== selectedCalendarDate) {
        return false;
      }
      if (q) {
        const hay = `${d.title || ''} ${d.text || ''} ${d.aiAnalysis || ''} ${d.date || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      dreamListEl.innerHTML = `
        <div class="card" style="text-align:center; color:var(--muted);">
          ${dreams.length ? 'No dreams match your filter.' : 'No dreams saved yet. Hold To Speak or tap Type Manually to record your first dream.'}
        </div>`;
      return;
    }

    dreamListEl.innerHTML = filtered.map((d) => {
      const moodLabel = MOOD_LABELS[d.mood] || `${d.mood}/5`;
      const sleepLabel = SLEEP_LABELS[d.sleepQuality] || `${d.sleepQuality}/5`;
      const isPendingDel = pendingDeleteId === d.id;

      return `
        <article class="dream-card" data-id="${escapeHtml(d.id)}">
          <div class="dream-header">
            <div>
              <h3 class="dream-title">${escapeHtml(d.title || 'Untitled Dream')}</h3>
              <div class="dream-meta">${escapeHtml(formatDreamDate(d.date, d.wakeTime))}</div>
            </div>
          </div>

          <div class="dream-metrics">
            <span class="metric-chip">Mood: ${escapeHtml(d.mood)}/5 (${escapeHtml(moodLabel)})</span>
            <span class="metric-chip">Sleep: ${escapeHtml(d.sleepQuality)}/5 (${escapeHtml(sleepLabel)})</span>
            <span class="metric-chip">Lucidity: ${escapeHtml(d.lucidity)}%</span>
          </div>

          <p class="dream-body">${escapeHtml(d.text)}</p>

          ${d.audio ? `<audio controls src="${escapeHtml(d.audio)}" style="width:100%; height:40px; margin-bottom:12px;"></audio>` : ''}

          ${d.aiAnalysis ? `
            <div class="dream-analysis">
              <div class="dream-analysis-head">💤 Pillow AI Reflection</div>
              <p class="dream-analysis-text">${escapeHtml(d.aiAnalysis)}</p>
            </div>` : ''}

          <div class="dream-actions">
            <button class="action-btn analyze" type="button" data-action="analyze">✨ Analyze My Dream</button>
            ${d.needsTranscription && d.audio ? `<button class="action-btn" type="button" data-action="retry-transcribe">🎙️ Retry Transcribe</button>` : ''}
            <button class="action-btn" type="button" data-action="edit">✏️ Edit</button>
            ${isPendingDel
              ? `<button class="danger-btn" type="button" data-action="confirm-delete">Confirm Delete</button>
                 <button class="action-btn" type="button" data-action="cancel-delete">Cancel</button>`
              : `<button class="action-btn" type="button" data-action="delete">🗑️ Delete</button>`
            }
          </div>
        </article>
      `;
    }).join('');
  }

  dreamListEl.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const card = btn.closest('.dream-card');
    if (!card) return;
    const id = card.dataset.id;
    const idx = dreams.findIndex((d) => String(d.id) === String(id));
    if (idx < 0) return;
    const dream = dreams[idx];
    const action = btn.dataset.action;

    if (action === 'edit') {
      openDreamModal(id);
    } else if (action === 'delete') {
      pendingDeleteId = id;
      renderDreams();
    } else if (action === 'cancel-delete') {
      pendingDeleteId = null;
      renderDreams();
    } else if (action === 'confirm-delete') {
      pendingDeleteId = null;
      lastDeletedBackup = { dream, index: idx };
      dreams.splice(idx, 1);
      renderDreams();
      renderCalendar();
      await deleteDreamOnBackend(id);
      showToast('Dream deleted', 'Undo', async () => {
        if (!lastDeletedBackup) return;
        dreams.splice(lastDeletedBackup.index, 0, lastDeletedBackup.dream);
        deletedIds = deletedIds.filter((x) => x !== lastDeletedBackup.dream.id);
        await saveDreamToBackend(lastDeletedBackup.dream);
        lastDeletedBackup = null;
        renderDreams();
        renderCalendar();
      });
    } else if (action === 'retry-transcribe') {
      btn.disabled = true;
      btn.textContent = 'Transcribing...';
      try {
        const text = await transcribeAudioDataUrl(dream.audio);
        dream.text = text || dream.text;
        if (!dream.title || dream.title.startsWith('Voice Dream')) {
          dream.title = autoTitleFromText(text);
        }
        dream.needsTranscription = false;
        dream.updatedAt = Date.now();
        await saveDreamToBackend(dream);
        renderDreams();
        showToast('Audio transcribed');
      } catch (err) {
        showToast(err.message || 'Could not transcribe yet');
        renderDreams();
      }
    } else if (action === 'analyze') {
      btn.disabled = true;
      btn.textContent = 'Analyzing...';
      try {
        const res = await fetchWithTimeout(fnUrl('ai'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'analyze',
            dreamText: `Title: ${dream.title}\nDate: ${dream.date} (Wake ${dream.wakeTime})\nMood: ${dream.mood}/5, Sleep: ${dream.sleepQuality}/5, Lucidity: ${dream.lucidity}%\nDream: ${dream.text}`,
            journalContext: buildJournalContext(15)
          })
        }, 15000);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Analysis failed');
        dream.aiAnalysis = data.reply || '';
        dream.updatedAt = Date.now();
        await saveDreamToBackend(dream);
        renderDreams();
        showToast('Analysis saved');
      } catch (err) {
        showToast(err.message || 'Analysis unavailable offline');
        renderDreams();
      }
    }
  });

  // ================= PILLOW AI CHAT =================
  function appendChatMessage(logEl, role, text) {
    const div = document.createElement('div');
    div.className = `msg ${role}`;
    div.textContent = text;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
  }

  appendChatMessage(
    pillowChatLog,
    'ai',
    'Hi, I’m Pillow. Tell me a dream or ask about patterns across your journal.'
  );

  async function sendPillowMessage(textOverride) {
    const q = (typeof textOverride === 'string' ? textOverride : pillowChatInput.value).trim();
    if (!q) return;
    if (typeof textOverride !== 'string') pillowChatInput.value = '';

    appendChatMessage(pillowChatLog, 'user', q);
    chatHistory.push({ role: 'user', content: q });

    const pendingDiv = document.createElement('div');
    pendingDiv.className = 'msg ai';
    pendingDiv.textContent = 'Thinking through your dreams...';
    pillowChatLog.appendChild(pendingDiv);
    pillowChatLog.scrollTop = pillowChatLog.scrollHeight;

    try {
      const res = await fetchWithTimeout(fnUrl('ai'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'chat',
          question: q,
          journalContext: buildJournalContext(25),
          history: chatHistory.slice(-10)
        })
      }, 15000);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI unavailable');
      const reply = data.reply || 'I could not form a reply just now.';
      pendingDiv.textContent = reply;
      chatHistory.push({ role: 'assistant', content: reply });
    } catch (err) {
      pendingDiv.textContent = `Could not reach Pillow AI: ${err.message || 'Check connection & GROQ_API_KEY'}`;
    }
  }

  document.getElementById('pillowChatSend').addEventListener('click', () => sendPillowMessage());
  pillowChatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendPillowMessage();
  });

  document.querySelectorAll('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', () => sendPillowMessage(chip.dataset.prompt));
  });

  // ================= DREAM DICTIONARY (LETTER-BY-LETTER JSON) =================
  async function syncSymbolNotes() {
    saveLocalJSON(SYMBOL_NOTES_KEY, symbolNotes);
    if (!navigator.onLine || isNativeShell() || window.location.protocol.indexOf('http') !== 0) return;
    try {
      const res = await fetch('/api/symbol-notes');
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.notes && typeof data.notes === 'object') {
        symbolNotes = { ...data.notes, ...symbolNotes };
        saveLocalJSON(SYMBOL_NOTES_KEY, symbolNotes);
      }
    } catch {}
  }

  async function saveSymbolNote(symbolKey, meaning) {
    symbolNotes[symbolKey] = meaning;
    saveLocalJSON(SYMBOL_NOTES_KEY, symbolNotes);
    if (!navigator.onLine || isNativeShell() || window.location.protocol.indexOf('http') !== 0) return;
    try {
      await fetch('/api/symbol-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbolId: symbolKey, meaning })
      });
    } catch {}
  }

  function normalizeSymbolKey(term) {
    return String(term || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  async function loadLetterEntries(letter) {
    const key = String(letter || '').toLowerCase();
    if (!key) return [];
    if (Array.isArray(loadedLetters[key])) {
      return loadedLetters[key];
    }
    const meta = letterIndex.find((item) => String(item.letter).toLowerCase() === key);
    const fileUrl = (meta && meta.file) ? meta.file : `data/dreams/${key}.json`;
    try {
      const res = await fetch(fileUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      loadedLetters[key] = Array.isArray(data) ? data : [];
    } catch {
      loadedLetters[key] = [];
    }
    return loadedLetters[key];
  }

  function renderLetterBar() {
    if (!symbolLetterBar) return;
    if (!letterIndex.length) {
      symbolLetterBar.innerHTML = '';
      if (symbolRangeBadge) symbolRangeBadge.textContent = '0 Letters Ready';
      return;
    }

    symbolLetterBar.innerHTML = letterIndex.map((item) => {
      const l = String(item.letter || '').toLowerCase();
      const label = l.toUpperCase();
      const countTxt = typeof item.count === 'number' ? ` (${item.count})` : '';
      return `<button class="letter-btn ${activeLetter === l ? 'active' : ''}" data-letter="${escapeHtml(l)}" type="button">${escapeHtml(label)}${escapeHtml(countTxt)}</button>`;
    }).join('');

    if (symbolRangeBadge) {
      const lettersText = letterIndex.map((i) => String(i.letter || '').toUpperCase()).join(', ');
      symbolRangeBadge.textContent = `Loaded: ${lettersText}`;
    }
  }

  async function selectLetter(letter) {
    const key = String(letter || '').toLowerCase();
    if (!key) return;
    activeLetter = key;
    renderLetterBar();
    symbolsGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted);">Loading ${escapeHtml(key.toUpperCase())} symbols...</div>`;
    await loadLetterEntries(key);
    renderSymbolsGrid();
  }

  async function initSymbolsUI() {
    try {
      const res = await fetch('data/dreams/index.json', { cache: 'no-store' });
      if (res.ok) {
        const parsed = await res.json();
        letterIndex = Array.isArray(parsed)
          ? parsed.filter((item) => item && item.letter && item.file)
          : [];
      }
    } catch {
      letterIndex = [];
    }

    renderLetterBar();

    if (letterIndex.length > 0) {
      await selectLetter(letterIndex[0].letter);
    } else {
      renderSymbolsGrid();
    }
  }

  function renderSymbolsGrid() {
    if (!letterIndex.length) {
      symbolsGrid.innerHTML = `
        <div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted);">
          No dream dictionary letters added yet. Add letter data (e.g. <code>data/dreams/a.json</code>) and register it in <code>data/dreams/index.json</code>.
        </div>`;
      return;
    }

    const entries = loadedLetters[activeLetter] || [];
    const q = symbolSearchInput.value.trim().toLowerCase();

    const filtered = entries.filter((entry) => {
      if (!q) return true;
      const termMatch = String(entry.term || '').toLowerCase().includes(q);
      const kwText = Array.isArray(entry.keywords) ? entry.keywords.join(' ') : String(entry.keywords || '');
      const kwMatch = kwText.toLowerCase().includes(q);
      const meaningMatch = String(entry.meaning || '').toLowerCase().includes(q);
      return termMatch || kwMatch || meaningMatch;
    });

    if (!filtered.length) {
      symbolsGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--muted);">No "${escapeHtml(activeLetter.toUpperCase())}" symbols matched your search.</div>`;
      return;
    }

    symbolsGrid.innerHTML = filtered.map((s) => {
      const symKey = normalizeSymbolKey(s.term);
      const hasNote = Boolean((symbolNotes[symKey] || '').trim());
      const keywords = Array.isArray(s.keywords) ? s.keywords.slice(0, 4) : [];
      return `
        <button class="symbol-card" type="button" data-sym-term="${escapeHtml(s.term)}">
          <div class="symbol-card-top">
            <span class="symbol-name">${escapeHtml(s.term)}</span>
            <span class="symbol-cat">${escapeHtml(activeLetter.toUpperCase())}</span>
          </div>
          <p class="symbol-quick">${escapeHtml(s.meaning || '')}</p>
          ${keywords.length ? `
            <div class="symbol-keywords">
              ${keywords.map((kw) => `<span class="symbol-kw">${escapeHtml(kw)}</span>`).join('')}
            </div>` : ''}
          ${hasNote ? `<span style="font-size:12px; color:#34d399; font-weight:600;">★ Personal meaning saved</span>` : ''}
        </button>
      `;
    }).join('');
  }

  function openSymbolDetail(term) {
    const entries = loadedLetters[activeLetter] || [];
    const sym = entries.find((s) => String(s.term || '').toLowerCase() === String(term || '').toLowerCase());
    if (!sym) return;

    const symKey = normalizeSymbolKey(sym.term);
    activeSymbolTerm = sym.term;
    document.getElementById('symbolDetailTitle').textContent = sym.term;
    document.getElementById('symbolDetailCat').textContent = `Letter ${activeLetter.toUpperCase()}`;

    const personalMeaning = symbolNotes[symKey] !== undefined ? symbolNotes[symKey] : '';
    const keywords = Array.isArray(sym.keywords) ? sym.keywords : [];
    const body = document.getElementById('symbolDetailBody');
    body.innerHTML = `
      <div class="symbol-detail-section">
        <h4>Core Meaning</h4>
        <p style="margin:0;">${escapeHtml(sym.meaning || '')}</p>
      </div>

      <div class="symbol-split">
        <div class="calm-box">
          <h4 style="margin:0 0 6px; font-size:13px; color:#a7f3d0; text-transform:uppercase;">If Positive</h4>
          <p style="margin:0; font-size:14px;">${escapeHtml(sym.positive || '')}</p>
        </div>
        <div class="scared-box">
          <h4 style="margin:0 0 6px; font-size:13px; color:#fecdd3; text-transform:uppercase;">If Negative</h4>
          <p style="margin:0; font-size:14px;">${escapeHtml(sym.negative || '')}</p>
        </div>
      </div>

      <div class="symbol-detail-section">
        <h4>Jungian View</h4>
        <p style="margin:0; font-size:14.5px;">${escapeHtml(sym.jungian || '')}</p>
      </div>

      <div class="symbol-detail-section">
        <h4>Dream Architecture</h4>
        <p style="margin:0; font-size:14.5px;">${escapeHtml(sym.dream_architecture || '')}</p>
      </div>

      ${keywords.length ? `
        <div class="symbol-detail-section">
          <h4>Keywords</h4>
          <div class="symbol-keywords">
            ${keywords.map((kw) => `<span class="symbol-kw">${escapeHtml(kw)}</span>`).join('')}
          </div>
        </div>` : ''}

      <div class="symbol-detail-section">
        <h4>My Meaning</h4>
        <textarea id="myMeaningInput" class="input-field" rows="3" placeholder="Write what this symbol personally means to you...">${escapeHtml(personalMeaning)}</textarea>
        <div style="margin-top:8px; display:flex; justify-content:flex-end;">
          <button id="saveMyMeaningBtn" class="primary-btn" type="button">Save My Meaning</button>
        </div>
      </div>
    `;

    symbolModal.classList.remove('hidden');

    const meaningInput = document.getElementById('myMeaningInput');
    document.getElementById('saveMyMeaningBtn').addEventListener('click', async () => {
      await saveSymbolNote(symKey, meaningInput.value);
      renderSymbolsGrid();
      showToast('Personal meaning saved');
    });
  }

  document.getElementById('closeSymbolModal').addEventListener('click', () => {
    symbolModal.classList.add('hidden');
  });

  symbolsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.symbol-card');
    if (card && card.dataset.symTerm) {
      openSymbolDetail(card.dataset.symTerm);
    }
  });

  symbolSearchInput.addEventListener('input', renderSymbolsGrid);

  if (symbolLetterBar) {
    symbolLetterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.letter-btn');
      if (!btn || !btn.dataset.letter) return;
      selectLetter(btn.dataset.letter);
    });
  }

  // ================= STRICT BUBBLE RULES =================
  // STATE 1 APP OPEN: appShell visible, bubble hidden
  // STATE 2 APP COLLAPSED: appShell hidden in .hidden wrapper (never unmounted), bubble on top
  function collapseToBubble() {
    closeBubbleAi();
    closeBubbleMenu();
    if (window.AndroidMini && typeof window.AndroidMini.minimize === 'function') {
      window.AndroidMini.minimize();
      return;
    }
    if (appShell) appShell.classList.add('hidden');
    document.body.classList.add('collapsed');
    clampBuddyPosition();
  }

  function openFromBubble() {
    closeBubbleAi();
    closeBubbleMenu();
    if (window.AndroidMini && typeof window.AndroidMini.expand === 'function') {
      window.AndroidMini.expand();
      return;
    }
    if (appShell) appShell.classList.remove('hidden');
    document.body.classList.remove('collapsed');
  }

  function exitFromBubble() {
    closeBubbleAi();
    closeBubbleMenu();
    if (window.AndroidMini && typeof window.AndroidMini.exit === 'function') {
      window.AndroidMini.exit();
      return;
    }
    if (appShell) appShell.classList.add('hidden');
    document.body.classList.add('collapsed');
  }

  document.getElementById('exitAppBtn').addEventListener('click', collapseToBubble);

  // Position Bubble AI drawer smartly inside viewport
  function positionBubblePanel() {
    const r = dreamBubbleWrap.getBoundingClientRect();
    const panelW = Math.min(window.innerWidth * 0.92, 310);
    const panelH = 270;
    let left = r.left - panelW + r.width;
    if (left < 10) left = 10;
    if (left + panelW > window.innerWidth - 10) left = window.innerWidth - panelW - 10;
    let top = r.top - panelH - 10;
    if (top < 10) top = r.bottom + 10;
    bubbleAiPanel.style.left = `${left}px`;
    bubbleAiPanel.style.top = `${top}px`;
  }

  function openBubbleAi() {
    bubbleAiPanel.classList.add('open');
    if (window.AndroidMini) {
      try {
        if (window.AndroidMini.setMiniChatOpen) window.AndroidMini.setMiniChatOpen(true);
        if (window.AndroidMini.setChatOpen) window.AndroidMini.setChatOpen(true);
        if (window.AndroidMini.setWindowSize) window.AndroidMini.setWindowSize(320, 390);
      } catch {}
    }
    if (isAndroidOverlay) {
      bubbleAiPanel.style.left = '8px';
      bubbleAiPanel.style.top = '104px';
    } else {
      positionBubblePanel();
    }
  }

  function closeBubbleAi() {
    bubbleAiPanel.classList.remove('open');
    if (window.AndroidMini) {
      try {
        if (window.AndroidMini.setMiniChatOpen) window.AndroidMini.setMiniChatOpen(false);
        if (window.AndroidMini.setChatOpen) window.AndroidMini.setChatOpen(false);
        if (window.AndroidMini.setWindowSize) window.AndroidMini.setWindowSize(120, 120);
      } catch {}
    }
  }

  const closeBubbleAiBtn = document.getElementById('closeBubbleAiBtn');
  if (closeBubbleAiBtn) {
    closeBubbleAiBtn.addEventListener('click', closeBubbleAi);
  }

  async function askFromBubble(text) {
    const q = (text || bubbleAiInput.value).trim();
    if (!q) return;
    bubbleAiInput.value = '';
    bubbleAiLog.textContent = `You: ${q}\n\nPillow: Thinking...`;
    bubbleHistory.push({ role: 'user', content: q });
    try {
      const res = await fetchWithTimeout(fnUrl('ai'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'chat',
          question: q,
          journalContext: buildJournalContext(20),
          history: bubbleHistory.slice(-8)
        })
      }, 15000);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI error');
      const reply = data.reply || 'No response';
      bubbleHistory.push({ role: 'assistant', content: reply });
      bubbleAiLog.textContent = `You: ${q}\n\nPillow: ${reply}`;
      if (window.AndroidMini && window.AndroidMini.speak) {
        window.AndroidMini.speak(reply);
      }
    } catch (err) {
      bubbleAiLog.textContent = `Pillow: ${err.message || 'Unavailable offline'}`;
    }
  }

  async function handleBubbleVoiceAudio(dataUrl) {
    bubbleAiLog.textContent = 'Transcribing voice...';
    try {
      const text = await transcribeAudioDataUrl(dataUrl);
      if (!text) {
        bubbleAiLog.textContent = 'Did not catch words. Try again.';
        return;
      }
      await askFromBubble(text);
    } catch (err) {
      bubbleAiLog.textContent = `Voice error: ${err.message || 'Check connection'}`;
    }
  }

  document.getElementById('bubbleAiSend').addEventListener('click', () => askFromBubble());
  bubbleAiInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') askFromBubble();
  });

  bubbleMicBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (isRecording && activeVoiceSource === 'bubble') {
      stopVoiceCapture();
    } else {
      startVoiceCapture('bubble');
    }
  });

  const pillowTabMicBtn = document.getElementById('pillowTabMicBtn');
  if (pillowTabMicBtn) {
    pillowTabMicBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (isRecording && activeVoiceSource === 'pillowTab') {
        stopVoiceCapture();
      } else {
        startVoiceCapture('pillowTab');
      }
    });
  }

  // ================= BUBBLE MENU & ACTIONS =================
  const bubbleMenuModal = document.getElementById('bubbleMenuModal');
  const closeBubbleMenuBtn = document.getElementById('closeBubbleMenu');

  function openBubbleMenu() {
    const container = document.getElementById('bubbleMenuOptions');
    if (container) {
      container.innerHTML = `
        <button id="bubbleMenuReturn" class="primary-btn" type="button" style="width:100%; min-height:48px; font-size:15px; font-weight:600;">🏠 Return to App</button>
        <button id="bubbleMenuTalk" class="secondary-btn" type="button" style="width:100%; min-height:48px; font-size:15px; font-weight:600;">💬 Talk to AI</button>
        <button id="bubbleMenuExit" class="danger-btn" type="button" style="width:100%; min-height:46px; font-size:14px; font-weight:600;">✕ Exit App</button>
      `;
      const retBtn = document.getElementById('bubbleMenuReturn');
      if (retBtn) retBtn.onclick = () => { closeBubbleMenu(); openFromBubble(); };
      const talkBtn = document.getElementById('bubbleMenuTalk');
      if (talkBtn) talkBtn.onclick = () => { closeBubbleMenu(); openBubbleAi(); };
      const exitBtn = document.getElementById('bubbleMenuExit');
      if (exitBtn) exitBtn.onclick = () => { exitFromBubble(); };
    }
    bubbleMenuModal.classList.remove('hidden');
  }

  function closeBubbleMenu() {
    bubbleMenuModal.classList.add('hidden');
  }

  if (closeBubbleMenuBtn) {
    closeBubbleMenuBtn.addEventListener('click', closeBubbleMenu);
  }

  const grantMicBtn = document.getElementById('grantMicBtn');
  if (grantMicBtn) {
    grantMicBtn.addEventListener('click', ensureMicPermission);
  }

  // Check mic permissions state if supported
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'microphone' }).then((status) => {
      if (status.state === 'prompt' && grantMicBtn) {
        grantMicBtn.style.display = 'inline-flex';
      }
    }).catch(() => {});
  }

  function clampBuddyPosition() {
    if (isAndroidOverlay) return;
    const winW = window.innerWidth || document.documentElement.clientWidth || 360;
    const winH = window.innerHeight || document.documentElement.clientHeight || 640;
    const savedPos = loadLocalJSON(BUBBLE_POS_KEY, null);
    if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
      const clampedLeft = Math.min(Math.max(6, savedPos.left), Math.max(6, winW - 84));
      const clampedTop = Math.min(Math.max(6, savedPos.top), Math.max(6, winH - 84));
      dreamBubbleWrap.style.left = clampedLeft + 'px';
      dreamBubbleWrap.style.top = clampedTop + 'px';
      dreamBubbleWrap.style.right = 'auto';
      dreamBubbleWrap.style.bottom = 'auto';
    }
  }

  // Draggable bubble orb on web (in Android overlay, FloatingBuddy.java drags the OS window)
  (function setupBubbleDrag() {
    if (isAndroidOverlay) {
      bubbleOrbBtn.addEventListener('click', openBubbleMenu);
      return;
    }

    const savedPos = loadLocalJSON(BUBBLE_POS_KEY, null);
    const winW = window.innerWidth || document.documentElement.clientWidth || 360;
    const winH = window.innerHeight || document.documentElement.clientHeight || 640;

    if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number' &&
        savedPos.left >= 0 && savedPos.left <= winW - 74 &&
        savedPos.top >= 0 && savedPos.top <= winH - 74) {
      dreamBubbleWrap.style.left = savedPos.left + 'px';
      dreamBubbleWrap.style.top = savedPos.top + 'px';
      dreamBubbleWrap.style.right = 'auto';
      dreamBubbleWrap.style.bottom = 'auto';
    } else {
      dreamBubbleWrap.style.right = '20px';
      dreamBubbleWrap.style.bottom = 'calc(84px + env(safe-area-inset-bottom))';
      dreamBubbleWrap.style.left = 'auto';
      dreamBubbleWrap.style.top = 'auto';
    }

    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;
    let dragging = false;
    let moved = false;
    let justDraggedUntil = 0;

    bubbleOrbBtn.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = dreamBubbleWrap.getBoundingClientRect();
      originLeft = rect.left;
      originTop = rect.top;
      try { bubbleOrbBtn.setPointerCapture(e.pointerId); } catch {}
    });

    bubbleOrbBtn.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 12 || Math.abs(dy) > 12) moved = true;
      if (!moved) return;
      const curW = window.innerWidth || document.documentElement.clientWidth || 360;
      const curH = window.innerHeight || document.documentElement.clientHeight || 640;
      const nextLeft = Math.min(Math.max(6, originLeft + dx), curW - 84);
      const nextTop = Math.min(Math.max(6, originTop + dy), curH - 84);
      dreamBubbleWrap.style.left = `${nextLeft}px`;
      dreamBubbleWrap.style.top = `${nextTop}px`;
      dreamBubbleWrap.style.right = 'auto';
      dreamBubbleWrap.style.bottom = 'auto';
      if (bubbleAiPanel.classList.contains('open')) positionBubblePanel();
    });

    bubbleOrbBtn.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      try { bubbleOrbBtn.releasePointerCapture(e.pointerId); } catch {}
      if (moved) {
        justDraggedUntil = Date.now() + 250;
        const curW = window.innerWidth || document.documentElement.clientWidth || 360;
        const rect = dreamBubbleWrap.getBoundingClientRect();
        // Edge-snapping to nearest side
        const snapLeft = rect.left + rect.width / 2 < curW / 2 ? 12 : Math.max(12, curW - rect.width - 12);
        dreamBubbleWrap.style.left = `${snapLeft}px`;
        saveLocalJSON(BUBBLE_POS_KEY, { left: snapLeft, top: rect.top });
      } else if (Date.now() >= justDraggedUntil) {
        openBubbleMenu();
      }
    });

    bubbleOrbBtn.addEventListener('pointercancel', () => {
      dragging = false;
    });

    window.addEventListener('resize', clampBuddyPosition);
  })();

  // Netlify badge removal safeguard
  function killNetlify() {
    document.querySelectorAll('a, div, span, button, iframe').forEach((el) => {
      if (el.id === 'appShell' || el.closest('#appShell') || el.closest('#dreamBubbleWrap')) return;
      const txt = (el.textContent || '').trim();
      if (txt.includes('Powered by Netlify')) {
        el.remove();
      }
    });
  }
  setInterval(killNetlify, 800);

  // ================= INIT =================
  renderDreams();
  renderCalendar();
  initSymbolsUI();
  syncWithBackend();
  syncSymbolNotes();
})();
