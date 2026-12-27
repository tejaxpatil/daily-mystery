import { dayNow, validCase, caseFor, norm, askLLM, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, cacheGet, cacheSet, track } from "./_limits.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { n, question } = req.body || {};
  const lang = cleanLang(req.body?.lang), att = Math.min(Math.max(parseInt(req.body?.attempt) || 0, 0), 99);
  const q = String(question || "").trim().slice(0, 160);
  if (!validCase(n)) return res.status(404).json({ error: "Unknown case." });
  if (q.length < 3) return res.status(400).json({ error: "Type a full yes/no question." });

  const today = dayNow(), C = caps(), { ip, pid } = identity(req);
  const kKey = `k:${n}:${att}:${pid}`, dKey = `d:${today}:${pid}`, iKey = `i:${today}:${ip}`;
  const refundUser = () => bumpMany([[kKey, -1], [dKey, -1], [iKey, -1]]);

  // Per attempt at a case (20), per player per day, per network per day. Refused/failed attempts are refunded.
  const [kn, dn, inn] = await bumpMany([[kKey, 1], [dKey, 1], [iKey, 1]]);
  if (kn > C.caseQ || dn > C.playerDay || inn > C.ip) {
    await refundUser();
    return res.status(429).json({ code: "limit", error: "Question limit reached for now. Try again later." });
  }

  const ckey = `${lang}|case${n}|${norm(q)}`, hit = await cacheGet(ckey);
  if (hit) { await track(today, pid, lang, ["asked"]); return res.json({ answer: hit }); }

  // Global budget for real Groq calls protects the free quota for everyone.
  const mKey = `m:${Math.floor(Date.now() / 60000)}`, gKey = `g:${today}`;
  const [mn, gn] = await bumpMany([[mKey, 1, 120], [gKey, 1]]);
  const refundGlobal = () => bumpMany([[mKey, -1, 120], [gKey, -1]]);
  if (mn > C.rpm || gn > C.global) {
    await Promise.all([refundGlobal(), refundUser()]);
    return res.status(503).json({ code: "busy", error: "Lots of people are playing right now. Try again in a little while." });
  }
  try {
    const answer = await askLLM(caseFor(n), q);
    if (answer === "UNCLEAR") await refundUser();
    else { await cacheSet(ckey, answer); await track(today, pid, lang, ["asked"]); }
    res.json({ answer });
  } catch (e) {
    console.error("ask failed:", e.message);
    await Promise.all([refundGlobal(), refundUser()]);
    res.status(503).json({ code: "busy", error: "The detective is busy right now. Try again in a minute." });
  }
}
