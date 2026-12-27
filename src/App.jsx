import { useEffect, useRef, useState } from "react";
import { T, LANGS, BRAND, fmt } from "./i18n.js";
import { sfx, isMuted, setMuted } from "./sound.js";
import { shareImage } from "./shareCard.js";
import Tutorial from "./Tutorial.jsx";
import Confetti from "./Confetti.jsx";

const STYLE = {
  YES: { cls: "g", sq: "🟩", emo: "✅", mood: "😄" }, NO: { cls: "r", sq: "🟥", emo: "❌", mood: "😅" },
  SOMETIMES: { cls: "y", sq: "🟨", emo: "🤔", mood: "🧐" }, IRRELEVANT: { cls: "x", sq: "⬜", emo: "💨", mood: "😶" },
  HINT: { cls: "h", sq: "💡", emo: "💡", mood: "🧐" },
};
const VOICE = { en: "en-IN", hi: "hi-IN", hn: "hi-IN", te: "te-IN", kn: "kn-IN", ta: "ta-IN", mr: "mr-IN" };
const EMPTY = { qs: [], wrong: [], status: "playing", answer: null, try: 0 };
const TOTAL = 30;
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
const firstUnsolved = (s) => { for (let i = 1; i <= TOTAL; i++) if (!s.includes(i)) return i; return 1; };

export default function App() {
  const [lang, setLang] = useState(() => (T[load("dm:lang", "en")] ? load("dm:lang", "en") : "en"));
  const [theme, setTheme] = useState(() => load("dm:theme", "") || (window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ? "dark" : "light"));
  const [solved, setSolved] = useState(() => load("dm:solved", []));
  const [cur, setCur] = useState(() => load("dm:cur", 0) || firstUnsolved(load("dm:solved", [])));
  const [pz, setPz] = useState(null), [g, setG] = useState(EMPTY), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const [text, setText] = useState(""), [mode, setMode] = useState("ask"), [copied, setCopied] = useState(false);
  const t = T[lang];
  const [mood, setMood] = useState("🕵️"), [party, setParty] = useState(false), timer = useRef(null);
  const react = (m, hold) => { setMood(m); clearTimeout(timer.current); if (!hold) timer.current = setTimeout(() => setMood("🕵️"), 2600); };
  const [name, setName] = useState(() => load("dm:name", "")), [nameIn, setNameIn] = useState(() => load("dm:name", ""));
  const [screen, setScreen] = useState(() => (!load("dm:seen", false) ? "landing" : load("dm:tut", false) ? "game" : "tutorial"));
  const [tutDone, setTutDone] = useState(() => load("dm:tut", false));
  const [muted, setMute] = useState(isMuted()), [listening, setListening] = useState(false), [installEv, setInstallEv] = useState(null);

  useEffect(() => { document.documentElement.dataset.theme = theme; save("dm:theme", theme); }, [theme]);
  useEffect(() => {
    setPz(null); setErr(""); setText(""); setMode("ask"); save("dm:lang", lang);
    document.documentElement.lang = lang === "hn" ? "hi-Latn" : lang;
    api(`/api/case?n=${cur}&lang=${lang}`).then((p) => { setPz(p); setG(load(`dm:case:${p.n}`, EMPTY)); }).catch((e) => setErr(e.message));
  }, [lang, cur]);
  useEffect(() => {
    const h = (e) => { e.preventDefault(); setInstallEv(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);

  const total = pz?.total || TOTAL;
  const picker = (
    <select className="lang" value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t.lang}>
      {LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
    </select>
  );
  const tools = (
    <span className="tools">
      <button type="button" className="icon" aria-label="Theme" title="Theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? "☀️" : "🌙"}</button>
      <button type="button" className="icon" aria-label={t.snd} title={t.snd} onClick={() => { const m = !muted; setMuted(m); setMute(m); }}>{muted ? "🔇" : "🔊"}</button>
      {picker}
    </span>
  );
  const soundBtn = tools; // Tutorial renders {soundBtn}{picker}: pass tools once, hide the separate picker there
  const goCase = (n) => { save("dm:cur", n); setCur(n); setScreen("game"); setErr(""); setText(""); setMode("ask"); };
  const nextUnsolved = (from) => { for (let i = 1; i < total; i++) { const m = ((from - 1 + i) % total) + 1; if (!solved.includes(m)) return m; } return null; };
  const restart = () => {
    Object.keys(localStorage).filter((k) => k.startsWith("dm:case:")).forEach((k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } });
    setSolved([]); save("dm:solved", []); goCase(1);
  };
  const play = (e) => { e?.preventDefault?.(); const n = nameIn.trim().slice(0, 20); setName(n); save("dm:name", n); save("dm:seen", true); setScreen(tutDone ? "game" : "tutorial"); };

  if (screen === "tutorial") return (
    <Tutorial t={t} lang={lang} picker={null} soundBtn={tools} playN={cur}
      onStart={() => { if (!tutDone) api("/api/event", { name: "tutorial_start", lang }).catch(() => {}); }}
      onDone={() => { if (!tutDone) api("/api/event", { name: "tutorial_done", lang }).catch(() => {}); save("dm:tut", true); setTutDone(true); setScreen("game"); }} />
  );
  if (screen === "landing") return (
    <div className="wrap landing">
      <div className="top"><span className="brand">{BRAND}</span>{tools}</div>
      <section className="hero">
        <div className="hero-mascot" aria-hidden="true">🕵️</div>
        <h1>{name ? fmt(t.back, { name }) : t.tag}</h1>
        <h2 className="rules-t">{t.rulesT}</h2>
        <ol className="rules">{t.rules.map((r) => <li key={r}><b>{r}</b></li>)}</ol>
        <form onSubmit={play} className="namebox">
          <label htmlFor="nm">{t.nameQ}</label>
          <input id="nm" value={nameIn} onChange={(e) => setNameIn(e.target.value)} maxLength={20} placeholder={t.namePh} autoComplete="given-name" />
          <button>{fmt(t.play, { n: cur })} →</button>
        </form>
      </section>
      <p className="streak" style={{ textAlign: "center" }}>{fmt(t.solvedOf, { n: solved.length, m: total })}</p>
      {installEv && <p style={{ textAlign: "center" }}><button type="button" className="alt" onClick={() => { installEv.prompt(); setInstallEv(null); }}>📲 {t.install}</button></p>}
    </div>
  );
  if (screen === "cases") return (
    <div className="wrap">
      <div className="top"><button className="brand linkish" onClick={() => setScreen("landing")}>{BRAND}</button>{tools}</div>
      <h2 className="gridt">{fmt(t.solvedOf, { n: solved.length, m: total })}</h2>
      <div className="cases">{Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" className={"cell" + (solved.includes(n) ? " done" : "") + (n === cur ? " cur" : "")} onClick={() => goCase(n)}>
          {n}{solved.includes(n) ? " ✓" : ""}</button>))}</div>
      <p><button type="button" className="alt" onClick={() => setScreen("game")}>← {t.case} #{cur}</button></p>
    </div>
  );
  if (!pz) return (
    <div className="wrap"><div className="top"><span className="brand">{BRAND}</span>{tools}</div>
      <p className="msg" style={{ color: "var(--muted)" }}>{err || t.loading}</p></div>
  );

  const over = g.status !== "playing", won = g.status === "won", used = g.qs.length, guessesLeft = pz.maxGuesses - g.wrong.length;
  const hasHint = g.qs.some((x) => x.a === "HINT"), full = used >= pz.maxQuestions, nextN = nextUnsolved(pz.n), allDone = solved.length >= total;
  const update = (n) => { setG(n); save(`dm:case:${pz.n}`, n); };
  const finish = (n, w) => { update(n); if (w && !solved.includes(pz.n)) { const s = [...solved, pz.n]; setSolved(s); save("dm:solved", s); } };
  const fail = (e) => { setErr(CODE_KEY[e.code] ? t[CODE_KEY[e.code]] : e.message); react("🕵️"); };
  const att = g.try || 0;
  const retry = () => { update({ ...EMPTY, try: att + 1 }); setMode("ask"); setErr(""); setText(""); react("🕵️"); };

  async function submit(e) { e.preventDefault(); run(text.trim()); }
  async function run(x) {
    if (!x || busy) return;
    setBusy(true); setErr(""); react("🤔", true);
    try {
      if (mode === "ask") {
        const { answer } = await api("/api/ask", { n: pz.n, lang, attempt: att, question: x });
        if (answer === "UNCLEAR") { setErr(t.unclear); react("😕"); }
        else { update({ ...g, qs: [...g.qs, { q: x, a: answer }] }); setText(""); react(STYLE[answer].mood); sfx.stamp(answer); try { navigator.vibrate?.(15); } catch { /* ignore */ } }
      } else {
        const wrongNext = g.wrong.length + 1;
        const out = await api("/api/guess", { n: pz.n, lang, guess: x, reveal: wrongNext >= pz.maxGuesses });
        if (out.correct) { finish({ ...g, status: "won", answer: out.answer }, true); react("🎉", true); sfx.win(); setParty(true); setTimeout(() => setParty(false), 4500); }
        else if (wrongNext >= pz.maxGuesses) { finish({ ...g, wrong: [...g.wrong, x], status: "lost", answer: out.answer }, false); react("😵", true); sfx.lose(); }
        else { update({ ...g, wrong: [...g.wrong, x] }); setErr(fmt(t.wrong, { t: x, n: pz.maxGuesses - wrongNext })); react("🙈"); sfx.stamp("NO"); }
        setText("");
      }
    } catch (e2) { fail(e2); }
    setBusy(false);
  }
  async function getHint() {
    if (busy) return;
    setBusy(true); setErr(""); react("🤔", true);
    try {
      const { n, c } = await api("/api/hint", { n: pz.n, lang, attempt: att });
      update({ ...g, qs: [...g.qs, { q: "", a: "HINT", hn: n, c }] }); react("🧐"); sfx.stamp("HINT");
    } catch (e2) { fail(e2); }
    setBusy(false);
  }
  function listen() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R || listening) return;
    const r = new R();
    r.lang = VOICE[lang]; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => setText(e.results[0][0].transcript);
    r.onend = () => setListening(false); r.onerror = () => setListening(false);
    setListening(true);
    try { r.start(); } catch { setListening(false); }
  }

  const grid = g.qs.map((x) => STYLE[x.a].sq).join("") + (won ? "🔎" : "");
  const title = won ? fmt(t.shareSolved, { n: used, m: pz.maxQuestions }) : t.shareFail;
  const shareText = `${name ? name + " · " : ""}${BRAND} #${pz.n}\n${title}\n${grid}\n${location.origin}`;
  async function share() {
    if (navigator.share) { navigator.share({ text: shareText }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(shareText); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  }
  async function shareImg() {
    try { await shareImage({ num: pz.n, won, max: pz.maxQuestions, answers: g.qs.map((x) => x.a), title, name, caseWord: t.case, brand: BRAND, url: location.origin, text: shareText }); }
    catch (e) { if (e?.name !== "AbortError") setErr(e.message); }
  }
  const canVoice = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const label = (x) => (x.a === "HINT" ? fmt(t.hintTxt, { n: x.hn, c: x.c }) : x.q);

  return (
    <div className="wrap">
      <div className="top"><button className="brand linkish" onClick={() => setScreen("landing")}>{BRAND}</button>{tools}</div>
      {party && <Confetti />}
      <p className="streak">{name ? fmt(t.hi, { name }) + " · " : ""}
        <button type="button" className="linkish prog" onClick={() => setScreen("cases")}>▦ {fmt(t.solvedOf, { n: solved.length, m: total })}</button></p>

      <header className="case">
        <div className="mascot" key={over ? g.status : mood} aria-hidden="true">{over ? (won ? "🏆" : "😵") : mood}</div>
        <h1>{t.case} #{pz.n}</h1>
        <p>{pz.hint}</p>
        <small>{fmt(t.info, { cat: t.cats[pz.category] || pz.category, q: pz.maxQuestions, g: pz.maxGuesses })}</small>
      </header>

      {over ? (
        <section className="over" aria-live="polite">
          <h2>{won ? fmt(t.solved, { n: used }) : t.closed}</h2>
          <p style={{ margin: ".3rem 0" }}>{t.wasA}: <b>{g.answer}</b></p>
          <div className="grid" aria-hidden="true">{grid}</div>
          {allDone && won && <p><b>{fmt(t.allDone, { m: total })}</b></p>}
          <div className="row two">
            {nextN ? <button onClick={() => goCase(nextN)}>{fmt(t.play, { n: nextN })} →</button>
              : allDone && <button onClick={restart}>{fmt(t.play, { n: 1 })} ↺</button>}
            <button className="alt" onClick={retry}>{t.retry}</button>
          </div>
          <div className="row two" style={{ marginTop: ".7rem" }}>
            <button className="alt" onClick={share}>{copied ? t.copied : t.share}</button>
            <button className="alt" onClick={shareImg}>🖼️ {t.shareImg}</button>
          </div>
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
            {canVoice && <button type="button" className={"mic" + (listening ? " on" : "")} onClick={listen} aria-label={t.voice} title={t.voice}>🎤</button>}
            <button disabled={busy || !text.trim() || (mode === "ask" && full)}>{busy ? "..." : mode === "ask" ? t.btnAsk : t.btnGuess}</button>
          </form>
          {mode === "ask" && used === 0 && !busy && (
            <div className="starters"><small>{t.starterT}</small>
              {t.starters.map((s) => <button type="button" key={s} className="chip" onClick={() => run(s)}>{s}</button>)}</div>
          )}
          {mode === "ask" && !hasHint && !full && (
            <div className="hintrow"><button type="button" className="alt small" onClick={getHint} disabled={busy}>{t.hintBtn}</button></div>
          )}
          {mode === "ask" && full && <p className="msg" style={{ color: "var(--muted)" }}>{t.noQ}</p>}
          <div className="meter" aria-hidden="true">{Array.from({ length: pz.maxQuestions }, (_, i) => <i key={i} className={g.qs[i] ? STYLE[g.qs[i].a].cls : ""} />)}</div>
          <p className="msg" role="alert">{err}</p>
        </>
      )}

      {g.qs.length > 0 && (
        <ol className="log">
          {g.qs.map((x, i) => ({ ...x, n: i + 1 })).reverse().map((x) => (
            <li key={x.n}><span className="q"><span className="n">{x.n}</span>{label(x)}</span>
              <span className={"stamp " + STYLE[x.a].cls}>{STYLE[x.a].emo} {t.st[x.a]}</span></li>
          ))}
        </ol>
      )}

      <details className="howto"><summary>{t.rulesT}</summary>
        <ol className="rules plain">{t.rules.map((r) => <li key={r}><b>{r}</b></li>)}</ol>
        <button type="button" className="alt small" onClick={() => setScreen("tutorial")}>▶ {t.tutTitle}</button></details>
    </div>
  );
}
