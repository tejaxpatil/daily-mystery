import { dayNow, validCase, caseFor, isMatch, local, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, track } from "./_limits.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { n, guess, reveal } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  if (!validCase(n)) return res.status(404).json({ error: "Unknown case." });
  const today = dayNow(), { ip, pid } = identity(req), xKey = `x:${today}:${ip}`;
  const [c] = await bumpMany([[xKey, 1]]);
  if (c > caps().guessIp) {
    await bumpMany([[xKey, -1]]);
    return res.status(429).json({ code: "limit", error: "Too many guesses for now. Try again later." });
  }
  const p = caseFor(n), correct = isMatch(p, String(guess || "").slice(0, 60), lang);
  if (correct) await track(today, pid, lang, ["won"]);
  else if (reveal) await track(today, pid, lang, ["lost"]);
  res.json({ correct, answer: correct || reveal ? local(p, lang).name : undefined });
}
