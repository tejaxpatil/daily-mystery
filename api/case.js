import { TOTAL, validCase, caseFor, local, cleanLang } from "./_util.js";
// GET /api/case?n=3&lang=hi -> the case's public info. The answer is never sent.
export default function handler(req, res) {
  const lang = cleanLang(req.query?.lang), n = Number(req.query?.n), k = validCase(n) ? n : 1, p = caseFor(k);
  res.setHeader("Cache-Control", "no-store");
  res.json({ n: k, total: TOTAL, category: p.cat, hint: local(p, lang).hint, maxQuestions: 20, maxGuesses: 3 });
}
