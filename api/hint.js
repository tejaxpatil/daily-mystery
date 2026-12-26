import { dayNow, validDay, puzzleFor, hintFor, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, track } from "./_limits.js";

// A hint costs one question (the game counts it as one), so it is limited exactly like a question.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  if (!validDay(day)) return res.status(409).json({ error: "That case isn't available. Refresh the page." });
  const today = dayNow(), C = caps(), { ip, pid } = identity(req), pKey = `p:${day}:${pid}`, iKey = `i:${today}:${ip}`;
  const [pn, inn] = await bumpMany([[pKey, 1], [iKey, 1]]);
  if (pn > C.player || inn > C.ip) {
    await bumpMany([[pKey, -1], [iKey, -1]]);
    return res.status(429).json({ code: "limit", error: "Today's question limit is reached." });
  }
  await track(today, pid, lang, ["hints"]);
  res.json(hintFor(puzzleFor(day, lang), lang));
}
