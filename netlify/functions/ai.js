// netlify/functions/ai.js
exports.handler = async (event) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { statusCode: 500, headers, body: JSON.stringify({ reply: "GROQ_API_KEY not set in Netlify" }) };
  let body = {}; try { body = JSON.parse(event.body || "{}"); } catch(e){}
  const prompt = body.prompt || body.message || "Interpret this dream";
  const bookContext = body.bookContext || "";

  // Try in order - if 1st is retired, 2nd works
  const models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "openai/gpt-oss-120b"];

  for (const model of models) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
        body: JSON.stringify({ model, messages: [
          { role: "system", content: "You are Pillow, Wavelord Dream AI. Interpret dreams warmly, explain symbols, feelings, and give gentle insight. Use book symbols if provided: " + bookContext },
          { role: "user", content: prompt }
        ], temperature: 0.7, max_tokens: 600 })
      });
      const data = await res.json();
      if (res.ok && data.choices?.[0]?.message?.content) {
        const reply = data.choices[0].message.content;
        return { statusCode: 200, headers, body: JSON.stringify({ reply, text: reply, answer: reply, model }) };
      }
      console.log("Model failed:", model, JSON.stringify(data).slice(0,300));
    } catch(err){ console.log("Model error:", model, err.message); }
  }
  return { statusCode: 500, headers, body: JSON.stringify({ reply: "AI failed - all Groq models failed. Check Netlify Logs > ai" }) };
};
