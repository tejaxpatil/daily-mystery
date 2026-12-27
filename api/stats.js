import { createHash, timingSafeEqual } from "node:crypto";
import { LAUNCH } from "./_puzzles.js";
import { dayNow, LANGS, DAY_MS } from "./_util.js";
import { persistent, redis } from "./_limits.js";

const same = (a, b) => timingSafeEqual(createHash("sha256").update(String(a)).digest(), createHash("sha256").update(String(b)).digest());
const EV = ["asked", "won", "lost", "hints", "a_asked", "a_won", "a_lost", "tutorial_start", "tutorial_done"];

// Private dashboard: /api/stats?key=YOUR_STATS_KEY (set STATS_KEY in Vercel). Anonymous aggregate counters only.
export default async function handler(req, res) {
  const secret = process.env.STATS_KEY;
  if (!secret) return res.status(404).json({ error: "Not found" });
  if (!same(req.query?.key || req.headers["x-stats-key"] || "", secret)) return res.status(401).json({ error: "Unauthorized" });
  if (!persistent()) return res.json({ note: "Redis is not configured, so no stats are stored." });
  const today = dayNow(), first = Math.max(Math.min(LAUNCH, today), today - 13);
  const days = Array.from({ length: today - first + 1 }, (_, i) => first + i);
  const cmds = [];
  for (const d of days) { cmds.push(["PFCOUNT", `s:${d}:players`]); for (const e of EV) cmds.push(["GET", `s:${d}:${e}`]); for (const l of LANGS) cmds.push(["GET", `s:${d}:lang:${l}`]); }
  const per = 1 + EV.length + LANGS.length;
  days.slice(1).forEach((d, i) => cmds.push(["PFCOUNT", `s:${days[i]}:players`, `s:${d}:players`])); // unions for retention
  cmds.push(["PFCOUNT", ...days.map((d) => `s:${d}:players`)]);
  const out = await redis(cmds), n = (x) => Number(x) || 0;
  const rows = days.map((d, i) => {
    const o = out.slice(i * per, (i + 1) * per), r = { date: new Date(d * DAY_MS).toISOString().slice(0, 10), players: n(o[0]) };
    EV.forEach((e, j) => { r[e] = n(o[1 + j]); });
    r.winRate = r.won + r.lost ? Math.round((100 * r.won) / (r.won + r.lost)) : null;
    r.tutorialCompletePct = r.tutorial_start ? Math.round((100 * r.tutorial_done) / r.tutorial_start) : null;
    r.languages = Object.fromEntries(LANGS.map((l, j) => [l, n(o[1 + EV.length + j])]).filter(([, v]) => v));
    return r;
  });
  const unions = out.slice(days.length * per, days.length * per + days.length - 1);
  rows.forEach((r, i) => { // players on day D who came back on day D+1 = |D| + |D+1| - |union|
    r.cameBackNextDay = i < rows.length - 1 ? Math.max(0, r.players + rows[i + 1].players - n(unions[i])) : null;
    r.nextDayReturnPct = r.cameBackNextDay !== null && r.players ? Math.round((100 * r.cameBackNextDay) / r.players) : null;
  });
  res.json({ generated: new Date().toISOString(), uniquePlayersInWindow: n(out[out.length - 1]), days: rows });
}
