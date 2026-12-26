import { LAUNCH } from "./_puzzles.js";
import { dayNow, validDay, launchDay, puzzleFor, local, cleanLang, DAY_MS, IST_MS } from "./_util.js";
export default function handler(req, res) {
  const lang = cleanLang(req.query?.lang), latest = dayNow(), asked = Number(req.query?.day);
  const d = validDay(asked) ? asked : latest, p = puzzleFor(d, lang), launch = launchDay();
  res.setHeader("Cache-Control", "no-store");
  res.json({ day: d, latest, launch, num: d - launch + 1, category: p.cat, hint: local(p, lang).hint,
    maxQuestions: 20, maxGuesses: 3, resetAt: (latest + 1) * DAY_MS - IST_MS });
}
