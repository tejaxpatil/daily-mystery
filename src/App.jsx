import { useEffect, useRef, useState } from "react";
import { T, LANGS, fmt } from "./i18n.js";

const STYLE = {
  YES: { cls: "g", sq: "🟩", emo: "✅", mood: "😄" }, NO: { cls: "r", sq: "🟥", emo: "❌", mood: "😅" },
  SOMETIMES: { cls: "y", sq: "🟨", emo: "🤔", mood: "🧐" }, IRRELEVANT: { cls: "x", sq: "⬜", emo: "💨", mood: "😶" },
};
const COLORS = ["#1E7B4F", "#C23B32", "#B9770E", "#2B4C7E", "#7C3AED", "#DB2777"];
const Confetti = () => (
  <div className="confetti" aria-hidden="true">
    {Array.from({ length: 48 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % 6],
      animationDelay: `${(i % 12) * 0.08}s`, animationDuration: `${2.2 + (i % 5) * 0.35}s` }} />)}
  </div>
);
const EMPTY = { qs: [], wrong: [], status: "playing", answer: null };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

const pid = () => {
  let p = load("dm:pid", "");
  if (!p) { p = (globalThis.crypto?.randomUUID?.() || String(Math.random()).slice(2) + Date.now()); save("dm:pid", p); }
  return p;
};
const CODE_KEY = { limit: "errLimit", busy: "errBusy" };
async function api(path, body) {
  const r = await fetch(path, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", "x-player": pid() },
    body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || "Something went wrong. Try again."), { code: j.code });
  return j;
}
const clock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)), p = (n) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };

export default function App() {
  const [lang, setLang] = useState(() => (T[load("dm:lang", "en")] ? load("dm:lang", "en") : "en"));
  const [pz, setPz] = useState(null), [g, setG] = useState(EMPTY), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const [stats, setStats] = useState(() => load("dm:stats", { played: 0, won: 0, streak: 0, best: 0, last: 0 }));
  const [text, setText] = useState(""), [mode, setMode] = useState("ask"), [now, setNow] = useState(Date.now()), [copied, setCopied] = useState(false);
  const t = T[lang];
  const [mood, setMood] = useState("🕵️"), [party, setParty] = useState(false), timer = useRef(null);
  const react = (m, hold) => { setMood(m); clearTimeout(timer.current); if (!hold) timer.current = setTimeout(() => setMood("🕵️"), 2600); };
  const [name, setName] = useState(() => load("dm:name", "")), [nameIn, setNameIn] = useState(() => load("dm:name", ""));
  const [screen, setScreen] = useState(() => (load("dm:seen", false) ? "game" : "landing"));
  const gkey = (day) => `dm:game:${lang}:${day}`;

  useEffect(() => {
    setPz(null); setErr(""); setText(""); setMode("ask"); save("dm:lang", lang);
    document.documentElement.lang = lang === "hn" ? "hi-Latn" : lang;
    api("/api/today?lang=" + lang).then((p) => { setPz(p); setG(load(`dm:game:${lang}:${p.day}`, EMPTY)); }).catch((e) => setErr(e.message));
  }, [lang]);
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);

  const picker = (
    <select className="lang" value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t.lang}>
      {LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
    </select>
  );
  if (screen === "landing") {
    const go = (e) => { e.preventDefault(); const n = nameIn.trim().slice(0, 20); setName(n); save("dm:name", n); save("dm:seen", true); setScreen("game"); };
    const sNow = pz ? (stats.last >= pz.day - 1 ? stats.streak : 0) : stats.streak;
    return (
      <div className="wrap landing">
        <div className="top"><span className="brand">Daily Mystery</span>{picker}</div>
        <section className="hero">
          <div className="hero-mascot" aria-hidden="true">🕵️</div>
          <h1>{name ? fmt(t.back, { name }) : t.tag}</h1>
          <p className="sub">{t.sub}</p>
          <form onSubmit={go} className="namebox">
            <label htmlFor="nm">{t.nameQ}</label>
            <input id="nm" value={nameIn} onChange={(e) => setNameIn(e.target.value)} maxLength={20} placeholder={t.namePh} autoComplete="given-name" />
            <button>{t.start} →</button>
          </form>
        </section>
        <ol className="steps">{[["🔎", t.s1], ["🟩", t.s2], ["🏆", t.s3]].map(([e, s]) => <li key={s}><span>{e}</span>{s}</li>)}</ol>
        <div className="statrow">
          <div><b>🔥 {sNow}</b><small>{t.streak}</small></div><div><b>{stats.best}</b><small>{t.best}</small></div><div><b>{stats.won}</b><small>{t.winsLbl}</small></div>
        </div>
        {pz && <p className="streak" style={{ textAlign: "center" }}>{t.case} #{pz.num} · {t.next} {clock(pz.resetAt - now)}</p>}
      </div>
    );
  }
  if (!pz) return (
    <div className="wrap"><div className="top"><span className="brand">Daily Mystery</span>{picker}</div>
      <p className="msg" style={{ color: "var(--muted)" }}>{err || t.loading}</p></div>
  );

  const over = g.status !== "playing", used = g.qs.length, guessesLeft = pz.maxGuesses - g.wrong.length;
  const update = (n) => { setG(n); save(gkey(pz.day), n); };
  const finish = (n, won) => {
    update(n);
    const s = { ...stats, played: stats.played + 1 };
    if (won) { s.won++; s.streak = stats.last === pz.day - 1 ? stats.streak + 1 : 1; s.best = Math.max(stats.best, s.streak); s.last = pz.day; }
    else s.streak = 0;
    setStats(s); save("dm:stats", s);
  };

  async function submit(e) { e.preventDefault(); run(text.trim()); }
  async function run(x) {
    if (!x || busy) return;
    setBusy(true); setErr(""); react("🤔", true);
    try {
      if (mode === "ask") {
        const { answer } = await api("/api/ask", { day: pz.day, lang, question: x });
        if (answer === "UNCLEAR") { setErr(t.unclear); react("😕"); }
        else { update({ ...g, qs: [...g.qs, { q: x, a: answer }] }); setText(""); react(STYLE[answer].mood); try { navigator.vibrate?.(15); } catch { /* ignore */ } }
      } else {
        const wrongNext = g.wrong.length + 1;
        const out = await api("/api/guess", { day: pz.day, lang, guess: x, reveal: wrongNext >= pz.maxGuesses });
        if (out.correct) { finish({ ...g, status: "won", answer: out.answer }, true); react("🎉", true); setParty(true); setTimeout(() => setParty(false), 4500); }
        else if (wrongNext >= pz.maxGuesses) { finish({ ...g, wrong: [...g.wrong, x], status: "lost", answer: out.answer }, false); react("😵", true); }
        else { update({ ...g, wrong: [...g.wrong, x] }); setErr(fmt(t.wrong, { t: x, n: pz.maxGuesses - wrongNext })); react("🙈"); }
        setText("");
      }
    } catch (e2) { setErr(CODE_KEY[e2.code] ? t[CODE_KEY[e2.code]] : e2.message); react("🕵️"); }
    setBusy(false);
  }

  const grid = g.qs.map((x) => STYLE[x.a].sq).join("") + (g.status === "won" ? "🔎" : "");
  const shareText = `${name ? name + " · " : ""}Daily Mystery #${pz.num}\n${g.status === "won" ? fmt(t.shareSolved, { n: used, m: pz.maxQuestions }) : t.shareFail}\n${grid}\n${location.origin}`;
  async function share() {
    if (navigator.share) { navigator.share({ text: shareText }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(shareText); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  }
  const streak = stats.last >= pz.day - 1 ? stats.streak : 0, left = pz.resetAt - now, full = used >= pz.maxQuestions;

  return (
    <div className="wrap">
      <div className="top"><button className="brand linkish" onClick={() => setScreen("landing")}>Daily Mystery</button>{picker}</div>
      {party && <Confetti />}
      <p className="streak">{name ? fmt(t.hi, { name }) + " · " : ""}{streak > 0 ? "🔥 " : ""}{t.streak} {streak} · {t.best} {stats.best}</p>

      <header className="case">
        <div className="mascot" key={over ? g.status : mood} aria-hidden="true">{over ? (g.status === "won" ? "🏆" : "😵") : mood}</div>
        <h1>{t.case} #{pz.num}</h1>
        <p>{pz.hint}</p>
        <small>{fmt(t.info, { cat: t.cats[pz.category] || pz.category, q: pz.maxQuestions, g: pz.maxGuesses })}</small>
      </header>

      {over ? (
        <section className="over" aria-live="polite">
          <h2>{g.status === "won" ? fmt(t.solved, { n: used }) : t.closed}</h2>
          <p style={{ margin: ".3rem 0" }}>{t.wasA}: <b>{g.answer}</b></p>
          <div className="grid" aria-hidden="true">{grid}</div>
          <div className="row"><button onClick={share}>{copied ? t.copied : t.share}</button>
            <span className="streak">{t.next} {clock(left)}</span></div>
          {left <= 0 && <p><button className="alt" onClick={() => location.reload()}>{t.newCase}</button></p>}
        </section>
      ) : (
        <>
          <div className="tabs" role="tablist">
            <button role="tab" aria-selected={mode === "ask"} className={mode === "ask" ? "on" : ""}
              onClick={() => { setMode("ask"); setErr(""); }}>{t.ask} ({pz.maxQuestions - used} {t.left})</button>
            <button role="tab" aria-selected={mode === "guess"} className={mode === "guess" ? "on" : ""}
              onClick={() => { setMode("guess"); setErr(""); }}>{t.guess} ({guessesLeft} {t.left})</button>
          </div>
          <form onSubmit={submit}>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={mode === "ask" ? 160 : 60}
              placeholder={mode === "ask" ? t.askPh : t.guessPh} aria-label={mode === "ask" ? t.btnAsk : t.btnGuess}
              disabled={busy || (mode === "ask" && full)} />
            <button disabled={busy || !text.trim() || (mode === "ask" && full)}>{busy ? "..." : mode === "ask" ? t.btnAsk : t.btnGuess}</button>
          </form>
          {mode === "ask" && used === 0 && !busy && (
            <div className="starters"><small>{t.starterT}</small>
              {t.starters.map((s) => <button type="button" key={s} className="chip" onClick={() => run(s)}>{s}</button>)}</div>
          )}
          {mode === "ask" && full && <p className="msg" style={{ color: "var(--muted)" }}>{t.noQ}</p>}
          <div className="meter" aria-hidden="true">{Array.from({ length: pz.maxQuestions }, (_, i) => <i key={i} className={g.qs[i] ? STYLE[g.qs[i].a].cls : ""} />)}</div>
          <p className="msg" role="alert">{err}</p>
        </>
      )}

      {g.qs.length > 0 && (
        <ol className="log">
          {g.qs.map((x, i) => ({ ...x, n: i + 1 })).reverse().map((x) => (
            <li key={x.n}><span className="q"><span className="n">{x.n}</span>{x.q}</span>
              <span className={"stamp " + STYLE[x.a].cls}>{STYLE[x.a].emo} {t.st[x.a]}</span></li>
          ))}
        </ol>
      )}

      <details><summary>{t.howT}</summary><p>{t.how}</p></details>
    </div>
  );
}
