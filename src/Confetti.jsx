const COLORS = ["#1E7B4F", "#C23B32", "#B9770E", "#2B4C7E", "#7C3AED", "#DB2777"];
export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % 6],
        animationDelay: `${(i % 12) * 0.08}s`, animationDuration: `${2.2 + (i % 5) * 0.35}s` }} />)}
    </div>
  );
}
