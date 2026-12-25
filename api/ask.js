import { dayNow, puzzleFor, norm, askLLM, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, cacheGet, cacheSet } from "./_limits.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { day, question } = req.body || {};
  const lang = cleanLang(req.body?.lang);
  const q = String(question || "").trim().slice(0, 160);
  if (day !== dayNow()) return res.status(409).json({ error: "A new puzzle is live. Refresh the page." });
  if (q.length < 3) return res.status(400).json({ error: "Type a full yes/no question." });

  const C = caps(), { ip, pid } = identity(req);
  const pKey = `p:${day}:${pid}`, iKey = `i:${day}:${ip}`;
  const refundUser = () => bumpMany([[pKey, -1], [iKey, -1]]);

  // 1) Per-player and per-network daily limits. Refused or failed attempts are refunded so they never block others.
  const [pn, inn] = await bumpMany([[pKey, 1], [iKey, 1]]);
  if (pn > C.player || inn > C.ip) {
    await refundUser();
    return res.status(429).json({ code: "limit", error: "Today's question limit is reached. A new case opens at midnight India time." });
  }

  // 2) Shared cache: repeated questions (like the starter chips) cost no Groq quota.
  const ckey = `${lang}|${day}|${norm(q)}`;
  const hit = await cacheGet(ckey);
  if (hit) return res.json({ answer: hit });

  // 3) Global budget for real Groq calls (per minute and per day).
  const mKey = `m:${Math.floor(Date.now() / 60000)}`, gKey = `g:${day}`;
  const [mn, gn] = await bumpMany([[mKey, 1, 120], [gKey, 1]]);
  const refundGlobal = () => bumpMany([[mKey, -1, 120], [gKey, -1]]);
  if (mn > C.rpm || gn > C.global) {
    await Promise.all([refundGlobal(), refundUser()]);
    return res.status(503).json({ code: "busy", error: "Lots of people are playing right now. Try again in a little while." });
  }

  try {
    const answer = await askLLM(puzzleFor(day, lang), q);
    if (answer === "UNCLEAR") await refundUser(); // the player isn't charged for a question we couldn't answer
    else await cacheSet(ckey, answer);
    res.json({ answer });
  } catch (e) {
    console.error("ask failed:", e.message);
    await Promise.all([refundGlobal(), refundUser()]);
    res.status(503).json({ code: "busy", error: "The detective is busy right now. Try again in a minute." });
  }
}
