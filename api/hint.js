import { dayNow, validCase, caseFor, hintFor, cleanLang } from "./_util.js";
import { caps, identity, bumpMany, track } from "./_limits.js";

// A hint costs one question, so it is limited exactly like a question.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { n } = req.body || {};
  const lang = cleanLang(req.body?.lang), att = Math.min(Math.max(parseInt(req.body?.attempt) || 0, 0), 99);
  if (!validCase(n)) return res.status(404).json({ error: "Unknown case." });
  const today = dayNow(), C = caps(), { ip, pid } = identity(req);
  const kKey = `k:${n}:${att}:${pid}`, dKey = `d:${today}:${pid}`, iKey = `i:${today}:${ip}`;
  const [kn, dn, inn] = await bumpMany([[kKey, 1], [dKey, 1], [iKey, 1]]);
  if (kn > C.caseQ || dn > C.playerDay || inn > C.ip) {
    await bumpMany([[kKey, -1], [dKey, -1], [iKey, -1]]);
    return res.status(429).json({ code: "limit", error: "Question limit reached for now." });
  }
  await track(today, pid, lang, ["hints"]);
  res.json(hintFor(caseFor(n), lang));
}
