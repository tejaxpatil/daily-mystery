import { LAUNCH } from "./_puzzles.js";
import { dayNow, puzzleFor, local, cleanLang, DAY_MS, IST_MS } from "./_util.js";
export default function handler(req, res) {
  const lang = cleanLang(req.query?.lang), d = dayNow(), p = puzzleFor(d, lang);
  res.setHeader("Cache-Control", "no-store");
  res.json({ day: d, num: Math.max(1, d - LAUNCH + 1), category: p.cat, hint: local(p, lang).hint,
    maxQuestions: 20, maxGuesses: 3, resetAt: (d + 1) * DAY_MS - IST_MS });
}
