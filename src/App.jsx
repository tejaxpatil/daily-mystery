import { useEffect, useRef, useState } from "react";
import { T, LANGS, fmt } from "./i18n.js";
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
  const [screen, setScreen] = useState(() => (!load("dm:seen", false) ? "landing" : load("dm:tut", false) ? "game" : "tutorial"));
  const [tutDone, setTutDone] = useState(() => load("dm:tut", false));
  const [viewDay, setViewDay] = useState(null), [muted, setMute] = useState(isMuted()), [listening, setListening] = useState(false), [installEv, setInstallEv] = useState(null);
  const gkey = (day) => `dm:game:${lang}:${day}`;

  useEffect(() => {
    setPz(null); setErr(""); setText(""); setMode("ask"); save("dm:lang", lang);
    document.documentElement.lang = lang === "hn" ? "hi-Latn" : lang;
    api(`/api/today?lang=${lang}${viewDay ? "&day=" + viewDay : ""}`)
      .then((p) => { setPz(p); setG(load(`dm:game:${lang}:${p.day}`, EMPTY)); }).catch((e) => setErr(e.message));
  }, [lang, viewDay]);
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  useEffect(() => {
    const h = (e) => { e.preventDefault(); setInstallEv(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);

  const picker = (
    <select className="lang" value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t.lang}>
      {LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
    </select>
  );
  const soundBtn = (
    <button type="button" className="icon" aria-label={t.snd} title={t.snd}
      onClick={() => { const m = !muted; setMuted(m); setMute(m); }}>{muted ? "🔇" : "🔊"}</button>
  );
  const install = () => { installEv.prompt(); setInstallEv(null); };

  if (screen === "tutorial") return (
    <Tutorial t={t} lang={lang} picker={picker} soundBtn={soundBtn}
      onStart={() => { if (!tutDone) api("/api/event", { name: "tutorial_start", lang }).catch(() => {}); }}
      onDone={() => { if (!tutDone) api("/api/event", { name: "tutorial_done", lang }).catch(() => {}); save("dm:tut", true); setTutDone(true); setScreen("game"); }} />
  );
  if (screen === "landing") {
    const go = (e) => { e.preventDefault(); const n = nameIn.trim().slice(0, 20); setName(n); save("dm:name", n); save("dm:seen", true); setScreen(tutDone ? "game" : "tutorial"); };
    const sNow = pz ? (stats.last >= pz.day - 1 ? stats.streak : 0) : stats.streak;
    return (
      <div className="wrap landing">
        <div className="top"><span className="brand">Daily Mystery</span><span className="tools">{soundBtn}{picker}</span></div>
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
        {installEv && <p style={{ textAlign: "center" }}><button type="button" className="alt" onClick={install}>📲 {t.install}</button></p>}
        {pz && <p className="streak" style={{ textAlign: "center" }}>{t.case} #{pz.num} · {t.next} {clock(pz.resetAt - now)}</p>}
      </div>
    );
  }
  if (!pz) return (
    <div className="wrap"><div className="top"><span className="brand">Daily Mystery</span><span className="tools">{soundBtn}{picker}</span></div>
      <p className="msg" style={{ color: "var(--muted)" }}>{err || t.loading}</p></div>
  );

  const isArchive = pz.day !== pz.latest;
  const past = Array.from({ length: 7 }, (_, i) => pz.latest - 1 - i).filter((d) => d >= pz.launch);
  const over = g.status !== "playing", used = g.qs.length, guessesLeft = pz.maxGuesses - g.wrong.length;
  const hasHint = g.qs.some((x) => x.a === "HINT"), full = used >= pz.maxQuestions;
  const update = (n) => { setG(n); save(gkey(pz.day), n); };
  const finish = (n, won) => {
    update(n);
    if (isArchive) return; // practice cases never touch your streak
    const s = { ...stats, played: stats.played + 1 };
    if (won) { s.won++; s.streak = stats.last === pz.day - 1 ? stats.streak + 1 : 1; s.best = Math.max(stats.best, s.streak); s.last = pz.day; }
    else s.streak = 0;
    setStats(s); save("dm:stats", s);
  };
  const fail = (e) => { setErr(CODE_KEY[e.code] ? t[CODE_KEY[e.code]] : e.message); react("🕵️"); };

  async function submit(e) { e.preventDefault(); run(text.trim()); }
  async function run(x) {
    if (!x || busy) return;
    setBusy(true); setErr(""); react("🤔", true);
    try {
      if (mode === "ask") {
        const { answer } = await api("/api/ask", { day: pz.day, lang, question: x });
        if (answer === "UNCLEAR") { setErr(t.unclear); react("😕"); }
        else { update({ ...g, qs: [...g.qs, { q: x, a: answer }] }); setText(""); react(STYLE[answer].mood); sfx.stamp(answer); try { navigator.vibrate?.(15); } catch { /* ignore */ } }
      } else {
        const wrongNext = g.wrong.length + 1;
        const out = await api("/api/guess", { day: pz.day, lang, guess: x, reveal: wrongNext >= pz.maxGuesses });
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
      const { n, c } = await api("/api/hint", { day: pz.day, lang });
      update({ ...g, qs: [...g.qs, { q: fmt(t.hintTxt, { n, c }), a: "HINT" }] }); react("🧐"); sfx.stamp("HINT");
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

  const grid = g.qs.map((x) => STYLE[x.a].sq).join("") + (g.status === "won" ? "🔎" : "");
  const title = g.status === "won" ? fmt(t.shareSolved, { n: used, m: pz.maxQuestions }) : t.shareFail;
  const shareText = `${name ? name + " · " : ""}Daily Mystery #${pz.num}\n${title}\n${grid}\n${location.origin}`;
  async function share() {
    if (navigator.share) { navigator.share({ text: shareText }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(shareText); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  }
  async function shareImg() {
    try { await shareImage({ num: pz.num, won: g.status === "won", max: pz.maxQuestions, answers: g.qs.map((x) => x.a), title, name, caseWord: t.case, url: location.origin, text: shareText }); }
    catch (e) { if (e?.name !== "AbortError") setErr(e.message); }
  }
  const streak = stats.last >= pz.latest - 1 ? stats.streak : 0, left = pz.resetAt - now;
  const canVoice = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  return (
    <div className="wrap">
      <div className="top"><button className="brand linkish" onClick={() => setScreen("landing")}>Daily Mystery</button><span className="tools">{soundBtn}{picker}</span></div>
      {party && <Confetti />}
      <p className="streak">{name ? fmt(t.hi, { name }) + " · " : ""}{streak > 0 ? "🔥 " : ""}{t.streak} {streak} · {t.best} {stats.best}</p>
      {isArchive && <div className="archive"><span>{t.archiveNote}</span>
        <button type="button" className="alt small" onClick={() => setViewDay(null)}>{t.toToday}</button></div>}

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
          <div className="row two"><button onClick={share}>{copied ? t.copied : t.share}</button>
            <button className="alt" onClick={shareImg}>🖼️ {t.shareImg}</button></div>
          {!isArchive && <p className="streak">{t.next} {clock(left)}</p>}
          {!isArchive && left <= 0 && <p><button className="alt" onClick={() => location.reload()}>{t.newCase}</button></p>}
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
            <li key={x.n}><span className="q"><span className="n">{x.n}</span>{x.q}</span>
              <span className={"stamp " + STYLE[x.a].cls}>{STYLE[x.a].emo} {t.st[x.a]}</span></li>
          ))}
        </ol>
      )}

      {past.length > 0 && (
        <details className="past"><summary>{t.pastT}</summary>
          <div className="chips">{past.map((d) => <button type="button" className="chip" key={d} onClick={() => setViewDay(d)}>#{d - pz.launch + 1}</button>)}</div></details>
      )}
      <p className="replay"><button type="button" className="alt small" onClick={() => setScreen("tutorial")}>▶ {t.howT}</button></p>
    </div>
  );
}
