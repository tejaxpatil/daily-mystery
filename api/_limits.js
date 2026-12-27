// Abuse protection for the free Groq quota. Counters live in Redis (Upstash via Vercel Marketplace) so they
// are shared by every serverless instance. With no Redis configured, or if Redis is down, it falls back to
// per-instance memory so the game keeps working (just with weaker limits).
import { createHash } from "node:crypto";

// A cap of 0 is honoured on purpose: GLOBAL_DAILY_CAP=0 works as an emergency off-switch for the AI.
const num = (k, d) => { const v = process.env[k]; return v !== undefined && v !== "" && Number.isFinite(Number(v)) ? Number(v) : d; };
export const caps = () => ({
  caseQ: num("CASE_QUESTION_CAP", 20),     // questions per attempt at one case (the game rule)
  playerDay: num("PLAYER_DAILY_CAP", 400), // questions per browser per day across all cases
  ip: num("IP_DAILY_CAP", 800),            // questions per network per day (room for shared Wi-Fi / hostels)
  guessIp: num("IP_GUESS_CAP", 400),       // guesses per network per day (stops answer brute-forcing)
  global: num("GLOBAL_DAILY_CAP", 900),    // real Groq calls per day, everyone combined (protects the free quota)
  rpm: num("RPM_CAP", 25),                 // real Groq calls per minute, everyone combined
});

const conf = () => ({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
});
export const persistent = () => { const c = conf(); return Boolean(c.url && c.token); };

export async function redis(cmds) {
  const { url, token } = conf();
  const r = await fetch(url.replace(/\/$/, "") + "/pipeline", {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return (await r.json()).map((x) => { if (x.error) throw new Error(x.error); return x.result; });
}

const mem = new Map(), memCache = new Map();
function memAdd(key, d, ttl) {
  const now = Date.now();
  let e = mem.get(key);
  if (!e || e.exp < now) e = { n: 0, exp: now + ttl * 1000 };
  e.n += d; mem.set(key, e);
  if (mem.size > 5000) for (const [k, v] of mem) if (v.exp < now) mem.delete(k);
  return e.n;
}

/** Add deltas to several counters in ONE round trip. items: [key, delta, ttlSeconds?]. Returns the new values. */
export async function bumpMany(items) {
  if (persistent()) {
    try {
      const cmds = [], at = [];
      for (const [k, d, ttl = 172800] of items) {
        at.push(cmds.length); cmds.push([d >= 0 ? "INCRBY" : "DECRBY", k, Math.abs(d)]);
        if (d > 0) cmds.push(["EXPIRE", k, ttl]);
      }
      const out = await redis(cmds);
      return at.map((i) => Number(out[i]));
    } catch (e) { console.error("limiter: Redis failed, using memory:", e.message); }
  }
  return items.map(([k, d, ttl = 172800]) => memAdd(k, d, ttl));
}

// Shared answer cache: the same question gets the same answer without spending Groq quota.
export async function cacheGet(key) {
  if (persistent()) { try { return (await redis([["GET", "c:" + key]]))[0]; } catch (e) { console.error("cache get:", e.message); } }
  return memCache.get(key) ?? null;
}
export async function cacheSet(key, val) {
  if (persistent()) { try { await redis([["SET", "c:" + key, val, "EX", 172800]]); return; } catch (e) { console.error("cache set:", e.message); } }
  if (memCache.size > 800) memCache.clear();
  memCache.set(key, val);
}

const hash = (s) => createHash("sha256").update(s + (process.env.IP_SALT || "daily-mystery")).digest("hex").slice(0, 16);
/** Anonymous identity: a hashed IP (never stored raw) and the random id the browser generated. */
export function identity(req) {
  const h = req.headers || {};
  const ip = hash(String(h["x-forwarded-for"] || "").split(",")[0].trim() || h["x-real-ip"] || req.socket?.remoteAddress || "unknown");
  const raw = String(h["x-player"] || "");
  return { ip, pid: /^[\w-]{8,64}$/.test(raw) ? raw : "anon-" + ip };
}

/** Anonymous usage stats (no personal data): counters per day plus a HyperLogLog of distinct player ids. Needs Redis. */
export async function track(day, pid, lang, events) {
  if (!persistent()) return;
  const TTL = 3456000; // keep 40 days
  const cmds = [["PFADD", `s:${day}:players`, pid], ["EXPIRE", `s:${day}:players`, TTL], ["INCR", `s:${day}:lang:${lang}`], ["EXPIRE", `s:${day}:lang:${lang}`, TTL]];
  for (const e of events) cmds.push(["INCR", `s:${day}:${e}`], ["EXPIRE", `s:${day}:${e}`, TTL]);
  try { await redis(cmds); } catch (e) { console.error("track failed:", e.message); }
}
