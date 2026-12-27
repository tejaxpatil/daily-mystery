import { useEffect, useState } from "react";
import { fmt } from "./i18n.js";
import { sfx } from "./sound.js";
import Confetti from "./Confetti.jsx";

// A scripted practice case ("Chair"). Answers are canned, so it never calls the AI and never spends quota.
const NAMES = { en: ["Chair"], hi: ["कुर्सी", "kursi"], hn: ["Kursi", "chair"], te: ["కుర్చీ", "kurchi"], kn: ["ಕುರ್ಚಿ", "kurchi"], ta: ["நாற்காலி", "naarkaali", "narkali"], mr: ["खुर्ची", "khurchi"] };
const ANS = ["NO", "NO", "YES", "YES"]; // alive? eat? bigger than a phone? in most homes?
const CL = { YES: ["g", "✅"], NO: ["r", "❌"], HINT: ["h", "💡"] };
const MOOD = ["🕵️", "🤔", "🧐", "😄", "🏆"];
const norm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
const letters = (s) => (typeof Intl.Segmenter === "function"
  ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(s)].map((x) => x.segment) : [...s]).filter((g) => g.trim());

export default function Tutorial({ t, lang, picker, soundBtn, onStart, onDone }) {
  const [step, setStep] = useState(0), [log, setLog] = useState([]), [text, setText] = useState(""), [err, setErr] = useState("");
  const name = NAMES[lang][0];
  useEffect(() => { onStart?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const asked = log.filter((e) => e.k === "q").map((e) => e.i);
  const ask = (i) => {
    if (asked.includes(i)) return;
    sfx.stamp(ANS[i]); setLog([...log, { k: "q", i, a: ANS[i] }]);
    if (asked.length + 1 >= 2) setStep(2);
  };
  const hint = () => { const l = letters(name); sfx.stamp("HINT"); setLog([...log, { k: "h", hn: l.length, c: l[0] }]); setStep(3); };
  const guess = (e) => {
    e.preventDefault();
    const g = norm(text);
    if (!g) return;
    if ([...NAMES[lang], "chair", "kursi", "kurchi"].some((n) => norm(n) === g)) { sfx.win(); setStep(4); setErr(""); }
    else { sfx.stamp("NO"); setErr(t.tutTry); }
  };
  const top = <div className="top"><span className="brand">Daily Mystery</span><span className="tools">{soundBtn}{picker}</span></div>;

  if (step === 0) return (
    <div className="wrap landing">{top}
      <section className="hero">
        <div className="hero-mascot" aria-hidden="true">🕵️</div>
        <h1>{t.tutTitle}</h1>
        <p className="sub">{t.tutIntro}</p>
        <div className="namebox"><button type="button" onClick={() => setStep(1)}>{t.tutStart} →</button></div>
      </section>
    </div>
  );

  const note = [null, t.tutAsk, t.tutStamps, t.tutGuess, null][step];
  return (
    <div className="wrap">{top}
      {step === 4 && <Confetti />}
      <div className="tutdots" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i < Math.min(step + 1, 4) ? "on" : ""} />)}</div>
      <p className="streak">{fmt(t.tutProg, { n: Math.min(step + 1, 4) })}</p>
      <header className="case">
        <div className="mascot" key={step} aria-hidden="true">{MOOD[step]}</div>
        <h1>{t.tutTitle}</h1>
        <p>{t.tutHint}</p>
        {note && <small>{note}</small>}
      </header>

      {step === 1 && <div className="starters">{t.starters.map((s, i) =>
        <button type="button" key={i} className="chip" disabled={asked.includes(i)} onClick={() => ask(i)}>{s}</button>)}</div>}
      {step === 2 && <div className="hintrow"><button type="button" className="alt small" onClick={hint}>{t.hintBtn}</button></div>}
      {step === 3 && (
        <>
          <form onSubmit={guess}>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={40} aria-label={t.btnGuess} placeholder={t.guessPh} />
            <button disabled={!text.trim()}>{t.btnGuess}</button>
          </form>
          <div className="starters"><button type="button" className="chip" onClick={() => setText(name)}>✍️ {name}</button></div>
          <p className="msg" role="alert">{err}</p>
        </>
      )}
      {step === 4 && (
        <section className="over" aria-live="polite">
          <h2>🎉 {name}</h2>
          <p>{t.tutWin}</p>
          <div className="row"><button type="button" onClick={onDone}>{t.tutGo} →</button></div>
        </section>
      )}

      {log.length > 0 && (
        <ol className="log">
          {log.map((e, i) => ({ ...e, n: i + 1 })).reverse().map((e) => {
            const a = e.k === "h" ? "HINT" : e.a, [cls, emo] = CL[a];
            const label = e.k === "h" ? fmt(t.hintTxt, { n: e.hn, c: e.c }) : t.starters[e.i];
            return <li key={e.n}><span className="q"><span className="n">{e.n}</span>{label}</span>
              <span className={"stamp " + cls}>{emo} {t.st[a]}</span></li>;
          })}
        </ol>
      )}
    </div>
  );
}
