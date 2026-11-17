exports.handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: JSON.stringify({ error: 'Use POST' }) };
    }

    const body = JSON.parse(event.body || '{}');
    let audio = body.audio || body.data || body.file || null;

    if (!audio) {
      return { statusCode: 400, body: JSON.stringify({ error: 'No audio' }) };
    }

    // Strip "data:audio/webm;base64," prefix if present
    if (typeof audio === 'string' && audio.includes(',')) {
      audio = audio.split(',')[1];
    }

    if (!audio || audio.length < 100) {
      return { statusCode: 400, body: JSON.stringify({ error: 'No audio - too short' }) };
    }

    // --- Send to Whisper ---
    // You need OPENAI_API_KEY in Netlify > Site settings > Environment variables
    const FormData = require('form-data');
    const form = new FormData();
    form.append('file', Buffer.from(audio, 'base64'), { filename: 'audio.webm', contentType: 'audio/webm' });
    form.append('model', 'whisper-1');

    const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, ...form.getHeaders() },
      body: form
    });

    const data = await res.json();

    if (!res.ok) {
      return { statusCode: 500, body: JSON.stringify({ error: data.error?.message || 'Whisper failed' }) };
    }

    return { statusCode: 200, body: JSON.stringify({ text: data.text }) };

  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
