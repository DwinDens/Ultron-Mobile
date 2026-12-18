// Worker Cloudflare « ultrone-core » : relaie les messages d'ULTRON vers Gemini.
// Secret à ajouter dans Cloudflare : GEMINI_API_KEY

const CORS = {
  "Access-Control-Allow-Origin": "https://dwindens.github.io",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const SYSTEM = "Tu es ULTRON, l'assistant personnel de Dens. Réponds en français, de façon brève et directe.";

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (req.method !== "POST") return new Response("ULTRON core en ligne", { headers: CORS });

    let body;
    try { body = await req.json(); } catch (e) {
      return new Response(JSON.stringify({ reply: "Requête illisible." }), { status: 400, headers: { ...CORS, "Content-Type": "application/json" } });
    }

    const history = Array.isArray(body.history) ? body.history : [];
    const contents = [
      ...history.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: String(m.content) }] })),
      { role: "user", parts: [{ text: String(body.message || "") }] },
    ];

    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents }),
    });
    const d = await r.json();
    const reply = d.candidates?.[0]?.content?.parts?.map(p => p.text).join("")
      || "Pas de réponse (" + (d.error?.message || r.status) + ")";

    return new Response(JSON.stringify({ reply }), { headers: { ...CORS, "Content-Type": "application/json" } });
  },
};
