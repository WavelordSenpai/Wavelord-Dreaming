// netlify/functions/transcribe.js
exports.handler = async (event) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { statusCode: 500, headers, body: JSON.stringify({ error: "GROQ_API_KEY is not set in Netlify" }) };
  let body = {}; try { body = JSON.parse(event.body || "{}"); } catch (e) {}
  if (!body.audioBase64) return { statusCode: 400, headers, body: JSON.stringify({ error: "No audio" }) };
  try {
    const buf = Buffer.from(body.audioBase64, 'base64');
    const filename = body.filename || 'dream.webm';
    let mime = 'audio/webm';
    if (filename.endsWith('.opus')) mime = 'audio/ogg';
    if (filename.endsWith('.ogg')) mime = 'audio/ogg';
    if (filename.endsWith('.m4a')) mime = 'audio/mp4';
    if (filename.endsWith('.mp3')) mime = 'audio/mpeg';
    if (filename.endsWith('.wav')) mime = 'audio/wav';
    if (filename.endsWith('.mp4')) mime = 'audio/mp4';
    const boundary = '----wavelord' + Date.now();
    const header = `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${filename}"\r\nContent-Type: ${mime}\r\n\r\n`;
    const footer = `\r\n--${boundary}\r\nContent-Disposition: form-data; name="model"\r\n\r\nwhisper-large-v3\r\n--${boundary}--\r\n`;
    const payload = Buffer.concat([Buffer.from(header), buf, Buffer.from(footer)]);
    const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", { method: "POST", headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "multipart/form-data; boundary=" + boundary }, body: payload });
    const data = await res.json();
    if (!res.ok) return { statusCode: res.status, headers, body: JSON.stringify({ error: "Groq Whisper error", details: data }) };
    return { statusCode: 200, headers, body: JSON.stringify({ text: data.text, answer: data.text, reply: data.text }) };
  } catch (err) { return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) }; }
};
