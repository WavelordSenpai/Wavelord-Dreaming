const express = require('express');
const fs = require('fs');
const path = require('path');
const aiFn = require('./netlify/functions/ai');
const transcribeFn = require('./netlify/functions/transcribe');

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

const DATA_DIR = path.join(__dirname, 'data');
const DREAMS_FILE = path.join(DATA_DIR, 'dreams.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DREAMS_FILE)) {
    fs.writeFileSync(DREAMS_FILE, '[]', 'utf8');
  }
}

function readDreams() {
  try {
    ensureDataFile();
    const raw = fs.readFileSync(DREAMS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Could not read dreams file:', err.message);
    return [];
  }
}

function writeDreams(dreams) {
  try {
    ensureDataFile();
    fs.writeFileSync(DREAMS_FILE, JSON.stringify(dreams, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not write dreams file:', err.message);
  }
}

function sanitizeDream(input) {
  if (!input || typeof input !== 'object') return null;
  const id = String(input.id || Date.now());
  const now = new Date();
  const defaultDate = now.toISOString().slice(0, 10);
  const defaultTime = now.toTimeString().slice(0, 5);

  const moodNum = Number(input.mood);
  const sleepNum = Number(input.sleepQuality);
  const lucidityNum = Number(input.lucidity);

  return {
    id,
    date: typeof input.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : defaultDate,
    wakeTime: typeof input.wakeTime === 'string' ? input.wakeTime.slice(0, 10) : defaultTime,
    title: typeof input.title === 'string' ? input.title.slice(0, 200) : '',
    text: typeof input.text === 'string' ? input.text : '',
    mood: Number.isFinite(moodNum) ? Math.min(5, Math.max(1, Math.round(moodNum))) : 3,
    sleepQuality: Number.isFinite(sleepNum) ? Math.min(5, Math.max(1, Math.round(sleepNum))) : 3,
    lucidity: Number.isFinite(lucidityNum) ? Math.min(100, Math.max(0, Math.round(lucidityNum))) : 0,
    aiAnalysis: typeof input.aiAnalysis === 'string' ? input.aiAnalysis : '',
    audio: typeof input.audio === 'string' ? input.audio : '',
    needsTranscription: Boolean(input.needsTranscription),
    createdAt: Number(input.createdAt) || Date.now(),
    updatedAt: Number(input.updatedAt) || Date.now()
  };
}

app.use(express.json({ limit: '25mb' }));

function netlifyAdapter(handler) {
  return async (req, res) => {
    try {
      const event = {
        httpMethod: req.method,
        headers: req.headers,
        queryStringParameters: req.query,
        body: req.method === 'GET' || req.method === 'HEAD' ? '' : JSON.stringify(req.body || {})
      };
      const result = await handler(event);
      if (result.headers) {
        for (const [k, v] of Object.entries(result.headers)) {
          res.setHeader(k, v);
        }
      }
      if (!res.getHeader('Content-Type')) {
        res.setHeader('Content-Type', 'application/json');
      }
      res.status(result.statusCode || 200).send(result.body || '');
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
}

// Netlify Function endpoints
app.all('/.netlify/functions/ai', netlifyAdapter(aiFn.handler));
app.all('/.netlify/functions/transcribe', netlifyAdapter(transcribeFn.handler));

// Backend Dream Journal persistence endpoints
app.get('/api/dreams', (req, res) => {
  const dreams = readDreams().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  res.json({ dreams });
});

app.post('/api/dreams', (req, res) => {
  const dream = sanitizeDream(req.body);
  if (!dream) return res.status(400).json({ error: 'Invalid dream payload' });
  const dreams = readDreams();
  const idx = dreams.findIndex((d) => String(d.id) === dream.id);
  if (idx >= 0) {
    dreams[idx] = dream;
  } else {
    dreams.unshift(dream);
  }
  writeDreams(dreams);
  res.status(201).json({ dream });
});

app.put('/api/dreams/:id', (req, res) => {
  const targetId = String(req.params.id);
  const dreams = readDreams();
  const idx = dreams.findIndex((d) => String(d.id) === targetId);
  const sanitized = sanitizeDream({ ...req.body, id: targetId, updatedAt: Date.now() });
  if (!sanitized) return res.status(400).json({ error: 'Invalid dream payload' });
  if (idx >= 0) {
    dreams[idx] = sanitized;
  } else {
    dreams.unshift(sanitized);
  }
  writeDreams(dreams);
  res.json({ dream: sanitized });
});

app.delete('/api/dreams/:id', (req, res) => {
  const targetId = String(req.params.id);
  const dreams = readDreams().filter((d) => String(d.id) !== targetId);
  writeDreams(dreams);
  res.json({ ok: true });
});

app.post('/api/dreams/sync', (req, res) => {
  const incoming = Array.isArray(req.body && req.body.dreams) ? req.body.dreams : [];
  const deletedIds = new Set(
    Array.isArray(req.body && req.body.deletedIds) ? req.body.deletedIds.map(String) : []
  );

  const map = new Map();
  for (const existing of readDreams()) {
    const id = String(existing.id);
    if (!deletedIds.has(id)) {
      map.set(id, existing);
    }
  }
  for (const raw of incoming) {
    const clean = sanitizeDream(raw);
    if (!clean || deletedIds.has(clean.id)) continue;
    const prev = map.get(clean.id);
    if (!prev || (clean.updatedAt || 0) >= (prev.updatedAt || 0)) {
      map.set(clean.id, clean);
    }
  }

  const merged = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  writeDreams(merged);
  res.json({ dreams: merged });
});

// Personal "My Meaning" notes for Dream Symbols
const SYMBOL_NOTES_FILE = path.join(DATA_DIR, 'symbol-notes.json');
function readSymbolNotes() {
  try {
    ensureDataFile();
    if (!fs.existsSync(SYMBOL_NOTES_FILE)) return {};
    const parsed = JSON.parse(fs.readFileSync(SYMBOL_NOTES_FILE, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

app.get('/api/symbol-notes', (req, res) => {
  res.json({ notes: readSymbolNotes() });
});

app.post('/api/symbol-notes', (req, res) => {
  const { symbolId, meaning } = req.body || {};
  if (!symbolId || typeof symbolId !== 'string') {
    return res.status(400).json({ error: 'symbolId required' });
  }
  const notes = readSymbolNotes();
  notes[symbolId] = typeof meaning === 'string' ? meaning : '';
  try {
    ensureDataFile();
    fs.writeFileSync(SYMBOL_NOTES_FILE, JSON.stringify(notes, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not write symbol notes:', err.message);
  }
  res.json({ notes });
});

// Static asset routing
const publicFiles = new Set([
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/icon.png',
  '/sw.js'
]);

app.get('/sw.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Service-Worker-Allowed', '/');
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/data/dreams', express.static(path.join(__dirname, 'data', 'dreams'), {
  fallthrough: false
}));
app.use('/data/dreams', (err, req, res, next) => {
  res.status(404).json({ error: 'Dream dictionary file not found' });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
  if (publicFiles.has(req.path)) {
    return res.sendFile(path.join(__dirname, req.path.slice(1)));
  }
  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Wavelord Dreaming server running at http://${HOST}:${PORT}`);
});
