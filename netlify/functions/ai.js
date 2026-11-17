// netlify/functions/ai.js
exports.handler = async (event) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { statusCode: 500, headers, body: JSON.stringify({ reply: "GROQ_API_KEY not set" }) };
  let body = {}; try { body = JSON.parse(event.body || "{}"); } catch(e){}
  const prompt = body.prompt || body.message || "Interpret this dream";
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "system", content: "You are Wavelord Dream AI. Interpret dreams warmly, explain symbols, feelings, and give gentle insight." }, { role: "user", content: prompt }], temperature: 0.7, max_tokens: 600 })
    });
    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || "No reply";
    return { statusCode: 200, headers, body: JSON.stringify({ reply, text: reply, answer: reply }) };
  } catch(err){ return { statusCode: 500, headers, body: JSON.stringify({ reply: err.message }) }; }
};
