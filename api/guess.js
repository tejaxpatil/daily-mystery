import { dayNow, puzzleFor, isMatch, local, cleanLang } from "./_util.js";
import { caps, identity, bumpMany } from "./_limits.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day, guess, reveal } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  if (day !== dayNow()) return res.status(409).json({ error: "A new puzzle is live. Refresh the page." });
  const xKey = `x:${day}:${identity(req).ip}`;
  const [n] = await bumpMany([[xKey, 1]]);
  if (n > caps().guessIp) {
    await bumpMany([[xKey, -1]]);
    return res.status(429).json({ code: "limit", error: "Too many guesses today. A new case opens at midnight India time." });
  }
  const p = puzzleFor(day, lang), correct = isMatch(p, String(guess || "").slice(0, 60), lang);
  res.json({ correct, answer: correct || reveal ? local(p, lang).name : undefined });
}
