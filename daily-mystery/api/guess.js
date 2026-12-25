import { dayNow, puzzleFor, isMatch, local, cleanLang } from "./_util.js";
export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day, guess, reveal } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  if (day !== dayNow()) return res.status(409).json({ error: "A new puzzle is live. Refresh the page." });
  const p = puzzleFor(day, lang), correct = isMatch(p, String(guess || "").slice(0, 60), lang);
  res.json({ correct, answer: correct || reveal ? local(p, lang).name : undefined });
}
