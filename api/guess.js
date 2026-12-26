import { dayNow, validDay, puzzleFor, isMatch, local, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, track } from "./_limits.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day, guess, reveal } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  if (!validDay(day)) return res.status(409).json({ error: "That case isn't available. Refresh the page." });
  const today = dayNow(), { ip, pid } = identity(req), xKey = `x:${today}:${ip}`;
  const [n] = await bumpMany([[xKey, 1]]);
  if (n > caps().guessIp) {
    await bumpMany([[xKey, -1]]);
    return res.status(429).json({ code: "limit", error: "Too many guesses today. A new case opens at midnight India time." });
  }
  const p = puzzleFor(day, lang), correct = isMatch(p, String(guess || "").slice(0, 60), lang), arch = day === today ? "" : "a_";
  if (correct) await track(today, pid, lang, [arch + "won"]);
  else if (reveal) await track(today, pid, lang, [arch + "lost"]);
  res.json({ correct, answer: correct || reveal ? local(p, lang).name : undefined });
}
