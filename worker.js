export default {
  async fetch(request, env) {
    const h = {
      'Access-Control-Allow-Origin': 'https://dwindens.github.io',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: h });
    const say = (reply, status = 200) => Response.json({ reply }, { status, headers: h });
    if (request.method !== 'POST') return say('ULTRON en ligne.');
    try {
      const { message, code } = await request.json();
      if (!env.CODE || code !== env.CODE) return say('Mot de passe incorrect. Écris « config ».', 401);
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: "Tu es ULTRON, assistant personnel. Réponds brièvement, dans la langue de l'utilisateur. Tu ne peux pas agir sur le téléphone." }] },
          contents: [{ parts: [{ text: String(message).slice(0, 2000) }] }]
        })
      });
      const d = await r.json();
      if (!r.ok) return say('Erreur Gemini ' + r.status + ' : ' + (d.error?.message || ''), 502);
      return say(d.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || 'Pas de réponse.');
    } catch (e) {
      return say('Erreur du serveur.', 500);
    }
  }
};
