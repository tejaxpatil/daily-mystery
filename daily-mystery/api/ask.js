import { dayNow, puzzleFor, norm, askLLM, cleanLang } from "./_util.js";
const cache = new Map(); // saves free-tier quota when many players ask similar questions
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day, question } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  const q = String(question || "").trim().slice(0, 160);
  if (day !== dayNow()) return res.status(409).json({ error: "A new puzzle is live. Refresh the page." });
  if (q.length < 3) return res.status(400).json({ error: "Type a full yes/no question." });
  const key = `${lang}|${day}|${norm(q)}`;
  if (cache.has(key)) return res.json({ answer: cache.get(key) });
  try {
    const answer = await askLLM(puzzleFor(day, lang), q);
    if (answer !== "UNCLEAR") { if (cache.size > 800) cache.clear(); cache.set(key, answer); }
    res.json({ answer });
  } catch (e) {
    console.error("ask failed:", e.message);
    res.status(503).json({ error: "The detective is busy right now. Try again in a minute." });
  }
}
