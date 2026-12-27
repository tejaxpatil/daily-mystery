// Draws a shareable result picture (1080x1350) on a canvas and shares or downloads it.
const COL = { YES: "#1E7B4F", NO: "#C23B32", SOMETIMES: "#B9770E", IRRELEVANT: "#7A8594", HINT: "#2B4C7E" };
const FONT = '"Bricolage Grotesque","Noto Sans Devanagari","Noto Sans Telugu","Noto Sans Kannada","Noto Sans Tamil",system-ui,sans-serif';

function round(x, px, py, w, h, r) {
  x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r);
  x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath();
}
function fit(x, text, weight, size, maxW) {
  let s = size;
  do { x.font = `${weight} ${s}px ${FONT}`; s -= 2; } while (x.measureText(text).width > maxW && s > 22);
}

export async function makeCard(o) {
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d");
  if (!x) throw new Error("Canvas unavailable");
  try { await document.fonts?.ready; } catch { /* ignore */ }
  const bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#2B4C7E"); bg.addColorStop(0.55, "#7C3AED"); bg.addColorStop(1, "#DB2777");
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.fillStyle = "#FBFCFB"; round(x, 70, 150, W - 140, H - 300, 48); x.fill();

  x.fillStyle = "#fff"; x.font = `800 56px ${FONT}`; x.fillText(o.brand || "The Mystery Game", 70, 105);
  x.fillStyle = "#172033"; fit(x, `${o.caseWord} #${o.num}`, 800, 112, 600); x.fillText(`${o.caseWord} #${o.num}`, 120, 330);
  x.font = "150px sans-serif"; x.fillText(o.won ? "🏆" : "😵", W - 300, 340);
  x.fillStyle = o.won ? "#1E7B4F" : "#C23B32"; fit(x, o.title, 700, 56, W - 240); x.fillText(o.title, 120, 430);

  const cols = 5, sz = 120, gap = 20, left = (W - (cols * sz + (cols - 1) * gap)) / 2;
  for (let i = 0; i < o.max; i++) {
    const px = left + (i % cols) * (sz + gap), py = 520 + Math.floor(i / cols) * (sz + gap), a = o.answers[i];
    x.fillStyle = a ? COL[a] || COL.IRRELEVANT : "#E3E8E5"; round(x, px, py, sz, sz, 22); x.fill();
    if (a === "HINT") { x.fillStyle = "#fff"; x.font = "64px sans-serif"; x.fillText("💡", px + 28, py + 82); }
  }
  if (o.name) { x.fillStyle = "#667085"; fit(x, o.name, 700, 46, W - 240); x.fillText(o.name, 120, 1150); }
  x.fillStyle = "#fff"; x.font = `700 40px ${FONT}`; x.fillText(String(o.url || "").replace(/^https?:\/\//, ""), 70, H - 70);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), "image/png"));
}

export async function shareImage(o) {
  const blob = await makeCard(o), file = new File([blob], `daily-mystery-${o.num}.png`, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: o.text }); return "shared"; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "downloaded";
}
