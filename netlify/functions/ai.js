// netlify/functions/ai.js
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

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    const msg = "GROQ_API_KEY is not set in Settings > Secrets.";
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: msg, reply: msg })
    };
  }

  let body = {};
  try {
    body = JSON.parse(event.body || "{}");
  } catch (e) {}

  const prompt = body.prompt || body.message || body.question || body.dreamText || "Interpret this dream";
  const journalContext = typeof body.journalContext === "string" ? body.journalContext : "";
  const bookContext = typeof body.bookContext === "string" ? body.bookContext : "";
  const mode = body.mode || "chat";
  const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

  let systemPrompt =
    "You are Pillow, the calm, empathetic dream companion inside Wavelord Dreaming. " +
    "You help users reflect on their dreams, recognize recurring emotional patterns, symbols, sleep quality, and lucidity trends. " +
    "Be warm, grounded, concise, and insightful. Never invent dreams the user did not log.";

  if (mode === "analyze") {
    systemPrompt +=
      " When analyzing a specific dream entry, structure your response clearly with: " +
      "1) Core Meaning & Emotional Tone, 2) Key Symbols, 3) Connection to Recent Dreams (if any in history), and 4) A gentle reflection question.";
  }

  if (journalContext) {
    systemPrompt += "\n\nUser's Dream Journal History:\n" + journalContext;
  }
  if (bookContext) {
    systemPrompt += "\n\nSymbol Reference Context:\n" + bookContext;
  }

  const messages = [{ role: "system", content: systemPrompt }];
  for (const item of history) {
    if (item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string") {
      messages.push({ role: item.role, content: item.content.slice(0, 2000) });
    }
  }
  messages.push({ role: "user", content: prompt });

  const models = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

  for (const model of models) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          max_tokens: 700
        })
      });
      const data = await res.json();
      if (res.ok && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
        const reply = data.choices[0].message.content;
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ reply, text: reply, answer: reply, model })
        };
      }
      console.log("Model failed:", model, JSON.stringify(data).slice(0, 300));
    } catch (err) {
      console.log("Model error:", model, err.message);
    }
  }

  const failMsg = "AI failed — all Groq models returned an error. Check GROQ_API_KEY and server logs.";
  return {
    statusCode: 500,
    headers,
    body: JSON.stringify({ error: failMsg, reply: failMsg })
  };
};
