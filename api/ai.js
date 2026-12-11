// RutaLex — asistente de siguiente paso con IA real (OpenRouter, modelos gratuitos en cascada).
// La llave vive SOLO en la variable de entorno del servidor OPENROUTER_API_KEY (Vercel).
// Nunca pongas la llave en el código ni en variables públicas.
const AREAS = ["Secretaría de Acuerdos","Secretaría de Proyectos","Firma","Lista de Acuerdos","Actuaría","Audiencias","Presidencia / Ponencia","Archivo","En búsqueda"];
const STATUSES = ["En integración","Con secretario de acuerdos","Con secretario de proyectos","En firma","Publicado en lista","Con actuario","En audiencia","En presidencia / ponencia","Prestado","En archivo","En búsqueda"];
const MODELS = (process.env.OPENROUTER_MODELS || "google/gemma-4-26b-a4b-it:free,liquid/lfm-2.5-2.6b:free,cohere/north-mini-code:free,openrouter/free")
  .split(",").map(s => s.trim()).filter(Boolean);

async function callModel(model, text, key) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://rutalex-three.vercel.app",
        "X-Title": "RutaLex"
      },
      body: JSON.stringify({
        model,
        temperature: 0.1,
        max_tokens: 700,
        messages: [
          { role: "system", content: `Eres un asistente de Legal Operations en un tribunal mexicano. Analiza la nota de un auto judicial y propone el siguiente movimiento operativo del expediente físico. Responde SOLO con JSON válido, sin markdown, con esta forma exacta: {"estado":"...","area":"...","siguiente":"...","riesgo":"..."}. El campo estado debe ser uno de: ${STATUSES.join(" | ")}. El campo area debe ser una de: ${AREAS.join(" | ")}. siguiente: acción concreta en máximo 8 palabras. riesgo: plazo o riesgo procesal a vigilar en máximo 10 palabras.` },
          { role: "user", content: text }
        ]
      })
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    const raw = data?.choices?.[0]?.message?.content || "";
    let parsed = null;
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) { try { parsed = JSON.parse(match[0]); } catch (_) {} }
    if (!parsed || !STATUSES.includes(parsed.estado) || !AREAS.includes(parsed.area)) {
      // Respaldo: algunos modelos gratuitos responden con razonamiento o texto libre.
      const estado = STATUSES.find(x => raw.includes(x));
      const area = AREAS.find(x => raw.includes(x));
      if (!estado || !area) throw new Error("Sin JSON válido");
      const sig = raw.match(/siguiente[^:\n]*:\s*([^\n]+)/i);
      const rie = raw.match(/riesgo[^:\n]*:\s*([^\n]+)/i);
      parsed = { estado, area, siguiente: sig ? sig[1].replace(/["}]/g, "").trim() : "Revisar siguiente paso", riesgo: rie ? rie[1].replace(/["}]/g, "").trim() : "Vigilar término procesal" };
    }
    return { estado: parsed.estado, area: parsed.area, siguiente: String(parsed.siguiente || "").slice(0, 120), riesgo: String(parsed.riesgo || "").slice(0, 140), model };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return res.status(503).json({ error: "IA no configurada" });
  const text = String(req.body?.text || "").trim().slice(0, 2000);
  if (!text) return res.status(400).json({ error: "Falta la nota del auto" });
  const errors = [];
  for (const model of MODELS) {
    try {
      const out = await callModel(model, text, key);
      return res.status(200).json(out);
    } catch (e) {
      errors.push(`${model}: ${e.message}`);
    }
  }
  return res.status(502).json({ error: "Modelos gratuitos no disponibles", errors });
};
