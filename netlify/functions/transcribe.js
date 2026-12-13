// netlify/functions/transcribe.js
exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, headers, body: JSON.stringify({ error: "Use POST" }) };
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: "GROQ_API_KEY is not set in Settings > Secrets." }) };
    }

    const body = JSON.parse(event.body || "{}");
    let audio = body.audio || body.data || body.file || null;
    if (!audio) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "No audio provided" }) };
    }

    let mimeType = typeof body.mimeType === "string" && body.mimeType ? body.mimeType.split(";")[0].trim() : "audio/webm";
    if (typeof audio === "string" && audio.startsWith("data:")) {
      const match = audio.match(/^data:([^;]+);/);
      if (match && match[1]) mimeType = match[1];
    }

    if (typeof audio === "string" && audio.includes(",")) {
      audio = audio.split(",")[1];
    }

    audio = String(audio).replace(/\s/g, "");
    if (!audio || audio.length < 100) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Recording too short — hold a bit longer and speak." }) };
    }

    const extMap = {
      "audio/webm": "webm",
      "audio/mp4": "mp4",
      "audio/m4a": "m4a",
      "audio/x-m4a": "m4a",
      "audio/ogg": "ogg",
      "audio/wav": "wav",
      "audio/mpeg": "mp3"
    };
    const ext = extMap[mimeType] || "webm";

    const buffer = Buffer.from(audio, "base64");
    const STT_MODELS = ["whisper-large-v3-turbo", "whisper-large-v3", "distil-whisper-large-v3-en"];
    let lastError = "Groq Whisper transcription failed";

    for (const model of STT_MODELS) {
      const boundary = "----Wavelord" + Date.now().toString(36);
      const header = Buffer.from(
        `--${boundary}\r\n` +
        `Content-Disposition: form-data; name="file"; filename="audio.${ext}"\r\n` +
        `Content-Type: ${mimeType}\r\n\r\n`
      );
      const footer = Buffer.from(
        `\r\n--${boundary}\r\n` +
        `Content-Disposition: form-data; name="model"\r\n\r\n` +
        `${model}\r\n` +
        `--${boundary}--\r\n`
      );
      const multipartBody = Buffer.concat([header, buffer, footer]);

      const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": `multipart/form-data; boundary=${boundary}`,
          "Content-Length": String(multipartBody.length)
        },
        body: multipartBody
      });

      const data = await res.json();
      if (res.ok) {
        return { statusCode: 200, headers, body: JSON.stringify({ text: data.text || "", model }) };
      }

      lastError = (data.error && data.error.message) || lastError;
      if (res.status === 401 || res.status === 403 || res.status === 429) {
        return { statusCode: res.status, headers, body: JSON.stringify({ error: lastError }) };
      }
    }

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: lastError })
    };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
