import { dayNow, cleanLang } from "./_util.js";
import { identity, track } from "./_limits.js";
// Anonymous funnel events (whitelisted). Counts how many players start and finish the practice round.
const OK = new Set(["tutorial_start", "tutorial_done"]);
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const name = String(req.body?.name || "");
  if (!OK.has(name)) return res.status(400).json({ error: "Unknown event." });
  await track(dayNow(), identity(req).pid, cleanLang(req.body?.lang), [name]);
  res.json({ ok: true });
}
