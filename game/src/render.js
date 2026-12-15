// Render: night-teal archive, brass markers, amber lamplight. All canvas,
// no images. HUD labels are named and large enough to read at 768x480.
import { GALLERIES, TOTAL_FORGERIES } from "./galleries.js";
import { forgeScene, PANEL_W, PANEL_H } from "./scene-forge.js";
import { forgedPanel } from "./forgery-mutations.js";
import { remainCount } from "./lamp-engine.js";
import { comboMultiplier, formatClock, accuracyPercent } from "./ledger-score.js";

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_LEFT = { x: 28, y: 142 };
export const PANEL_RIGHT = { x: 692, y: 142 };
const INK = "#f2e7cd", DIM = "#a8b8ae", BRASS = "#e8b34b", BG = "#0a1a1e";

function text(ctx, s, x, y, size, color = INK, align = "left", weight = 700) {
  ctx.fillStyle = color;
  ctx.font = weight + " " + size + "px Georgia, 'Times New Roman', serif";
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(s, x, y);
}
function box(ctx, x, y, w, h, fill, stroke) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); }
}

export function drawObject(ctx, o) {
  if (o.vanished) return;
  ctx.save();
  ctx.translate(o.x, o.y); ctx.rotate(o.tilt); ctx.scale(o.flip, 1);
  const s = o.size, c = o.color;
  ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.lineCap = "round";
  const circle = (x, y, r, fill = true) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); fill ? ctx.fill() : ctx.stroke(); };
  switch (o.kind) {
    case "face":
      circle(0, 0, s * 0.8); ctx.fillStyle = "#22303a";
      circle(-s * 0.3, -s * 0.15, 3); circle(s * 0.3, -s * 0.15, 3);
      ctx.strokeStyle = "#22303a"; ctx.beginPath(); ctx.arc(0, s * 0.25, s * 0.32, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = c; ctx.fillRect(-s * 0.85, -s * 1.05, s * 1.7, s * 0.28); break;
    case "frame":
      ctx.strokeRect(-s * 0.75, -s * 0.95, s * 1.5, s * 1.9);
      ctx.fillStyle = "#e6d7b8"; ctx.fillRect(-s * 0.55, -s * 0.75, s * 1.1, s * 1.5);
      ctx.fillStyle = c; circle(0, -s * 0.2, s * 0.34); ctx.fillRect(-s * 0.4, s * 0.25, s * 0.8, s * 0.4); break;
    case "candle":
      ctx.fillRect(-s * 0.32, -s * 0.2, s * 0.64, s * 1.1);
      ctx.fillStyle = "#ffd97a"; ctx.beginPath();
      ctx.ellipse(0, -s * 0.62, s * 0.24, s * 0.42, 0, 0, 7); ctx.fill(); break;
    case "lamp":
      ctx.beginPath(); ctx.moveTo(-s * 0.7, s * 0.1); ctx.lineTo(s * 0.7, s * 0.1);
      ctx.lineTo(s * 0.4, -s * 0.8); ctx.lineTo(-s * 0.4, -s * 0.8); ctx.closePath(); ctx.fill();
      ctx.fillRect(-3, s * 0.1, 6, s * 0.8); ctx.fillRect(-s * 0.45, s * 0.88, s * 0.9, 5);
      ctx.fillStyle = "rgba(255,214,120,.85)"; circle(0, -s * 0.25, s * 0.3); break;
    case "key":
      circle(-s * 0.45, 0, s * 0.42, false);
      ctx.beginPath(); ctx.moveTo(-s * 0.05, 0); ctx.lineTo(s * 0.95, 0); ctx.stroke();
      ctx.fillRect(s * 0.55, 0, 6, s * 0.45); ctx.fillRect(s * 0.85, 0, 6, s * 0.62); break;
    case "clock":
      circle(0, 0, s * 0.85, false); ctx.fillStyle = "#e6d7b8"; circle(0, 0, s * 0.72);
      ctx.strokeStyle = "#22303a"; ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(0, -s * 0.55); ctx.moveTo(0, 0); ctx.lineTo(s * 0.45, s * 0.2); ctx.stroke(); break;
    case "flower":
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circle(Math.cos(a) * s * 0.45, Math.sin(a) * s * 0.45 - s * 0.2, s * 0.34); }
      ctx.fillStyle = "#ffd97a"; circle(0, -s * 0.2, s * 0.3);
      ctx.strokeStyle = "#5d8a4a"; ctx.beginPath(); ctx.moveTo(0, s * 0.1); ctx.lineTo(0, s); ctx.stroke(); break;
    case "book":
      ctx.fillRect(-s * 0.62, -s * 0.9, s * 1.24, s * 1.8);
      ctx.fillStyle = "#e6d7b8"; ctx.fillRect(-s * 0.42, -s * 0.68, s * 0.84, s * 0.5);
      ctx.fillStyle = c; ctx.fillRect(-s * 0.62, s * 0.45, s * 1.24, s * 0.18); break;
    case "boat":
      ctx.beginPath(); ctx.moveTo(-s, s * 0.45); ctx.lineTo(s, s * 0.45); ctx.lineTo(s * 0.6, s * 0.95); ctx.lineTo(-s * 0.6, s * 0.95); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#e6d7b8"; ctx.beginPath(); ctx.moveTo(0, s * 0.45); ctx.lineTo(0, -s); ctx.stroke();
      ctx.fillStyle = "#e6d7b8"; ctx.beginPath(); ctx.moveTo(2, -s); ctx.lineTo(s * 0.75, s * 0.35); ctx.lineTo(2, s * 0.35); ctx.closePath(); ctx.fill(); break;
    case "fish":
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.95, s * 0.5, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(s * 0.8, 0); ctx.lineTo(s * 1.3, -s * 0.55); ctx.lineTo(s * 1.3, s * 0.55); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#12262e"; circle(-s * 0.55, -s * 0.12, 3.5); break;
    case "shell":
      ctx.beginPath(); ctx.arc(0, s * 0.35, s * 0.85, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(20,30,36,.55)"; ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(0, s * 0.35); ctx.lineTo(i * s * 0.38, -s * 0.45); ctx.stroke(); } break;
    case "star": case "planet": case "moon": {
      if (o.kind === "star") {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * 0.45 : s; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fill();
      } else if (o.kind === "planet") {
        circle(0, 0, s * 0.62); ctx.save(); ctx.rotate(-0.35); ctx.strokeStyle = "#e6d7b8";
        ctx.beginPath(); ctx.ellipse(0, 0, s * 1.15, s * 0.34, 0, 0, 7); ctx.stroke(); ctx.restore();
      } else {
        circle(0, 0, s * 0.8); ctx.fillStyle = "rgba(14,34,40,.92)"; circle(s * 0.42, -s * 0.25, s * 0.68);
      } break; }
    case "bottle":
      ctx.fillRect(-s * 0.42, -s * 0.15, s * 0.84, s * 1.1);
      ctx.fillRect(-s * 0.16, -s * 0.95, s * 0.32, s * 0.85);
      ctx.fillStyle = "#e6d7b8"; ctx.fillRect(-s * 0.3, s * 0.15, s * 0.6, s * 0.45); break;
    case "loaf":
      ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.95, s * 0.62, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(90,50,20,.7)"; ctx.lineWidth = 3;
      for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * s * 0.4 - 6, -s * 0.28); ctx.lineTo(i * s * 0.4 + 6, s * 0.02); ctx.stroke(); } break;
    case "cup":
      ctx.beginPath(); ctx.moveTo(-s * 0.7, -s * 0.5); ctx.lineTo(s * 0.7, -s * 0.5); ctx.lineTo(s * 0.5, s * 0.65); ctx.lineTo(-s * 0.5, s * 0.65); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.82, 0, s * 0.34, -1.2, 1.2); ctx.stroke();
      ctx.strokeStyle = "rgba(240,240,230,.75)"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-s * 0.25, -s * 0.75); ctx.quadraticCurveTo(0, -s, s * 0.25, -s * 0.75); ctx.stroke(); break;
    case "jar":
      ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.68, s * 0.82, 0, 0, 7); ctx.fill();
      ctx.fillRect(-s * 0.45, -s * 0.95, s * 0.9, s * 0.3);
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(-s * 0.25, 0, s * 0.16, s * 0.45, 0.2, 0, 7); ctx.fill(); break;
    case "leaf":
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.95, -s * 0.1, 0, s);
      ctx.quadraticCurveTo(-s * 0.95, -s * 0.1, 0, -s); ctx.fill();
      ctx.strokeStyle = "rgba(20,50,30,.6)"; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s); ctx.stroke(); break;
    case "butterfly":
      ctx.beginPath(); ctx.ellipse(-s * 0.5, -s * 0.3, s * 0.55, s * 0.4, -0.6, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(s * 0.5, -s * 0.3, s * 0.55, s * 0.4, 0.6, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-s * 0.45, s * 0.4, s * 0.45, s * 0.34, 0.6, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(s * 0.45, s * 0.4, s * 0.45, s * 0.34, -0.6, 0, 7); ctx.fill();
      ctx.fillStyle = "#22303a"; ctx.fillRect(-3, -s * 0.7, 6, s * 1.5); break;
    case "umbrella":
      ctx.beginPath(); ctx.arc(0, s * 0.15, s * 0.95, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#e6d7b8"; ctx.beginPath(); ctx.moveTo(0, -s * 0.8); ctx.lineTo(0, s * 0.85);
      ctx.arc(s * 0.22, s * 0.85, s * 0.22, Math.PI, 0, true); ctx.stroke(); break;
    default:
      circle(0, 0, s * 0.7);
  }
  // Count pips: the recount mutation changes this row of brass dots.
  ctx.fillStyle = "#ffe9a8";
  for (let i = 0; i < o.count; i++) circle((i - (o.count - 1) / 2) * 11, s + 9, 3.4);
  ctx.restore();
}

function drawPanel(ctx, origin, gallery, objects, run, label, nowMs) {
  ctx.save(); ctx.translate(origin.x, origin.y);
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, gallery.wall); grad.addColorStop(0.78, gallery.wall2); grad.addColorStop(1, gallery.floor);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.strokeStyle = "rgba(232,179,75,.20)"; ctx.lineWidth = 2;
  for (let r = 0; r < 7; r++) { ctx.beginPath(); ctx.moveTo(14, 76 + r * 62); ctx.lineTo(PANEL_W - 14, 76 + r * 62); ctx.stroke(); }
  for (let cix = 0; cix <= 4; cix++) { ctx.beginPath(); ctx.moveTo(cix * 140, 0); ctx.lineTo(cix * 140, PANEL_H); ctx.stroke(); }
  const glow = ctx.createRadialGradient(PANEL_W / 2, 90, 40, PANEL_W / 2, 90, 430);
  glow.addColorStop(0, "rgba(255,205,110,.20)"); glow.addColorStop(1, "rgba(255,205,110,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  objects.forEach((o) => drawObject(ctx, o));
  // Permanently darkened quadrants (wrong clicks) — both panels, forever.
  run.darkQuadrants.forEach((q) => {
    const dx = (q % 2) * PANEL_W / 2, dy = Math.floor(q / 2) * PANEL_H / 2;
    ctx.fillStyle = "rgba(2,6,10,.62)"; ctx.fillRect(dx, dy, PANEL_W / 2, PANEL_H / 2);
    ctx.strokeStyle = "rgba(232,179,75,.35)"; ctx.setLineDash([7, 7]);
    ctx.strokeRect(dx + 3, dy + 3, PANEL_W / 2 - 6, PANEL_H / 2 - 6); ctx.setLineDash([]);
    text(ctx, "DARK ZONE — lamp lost here", dx + PANEL_W / 4, dy + PANEL_H / 2 - 18, 17, "#c9a24b", "center");
  });
  // Brass markers on found forgeries.
  run.forgeries.filter((f) => run.found.has(f.objectId)).forEach((f) => {
    ctx.strokeStyle = BRASS; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(f.x, f.y, 34, 0, 7); ctx.stroke();
    ctx.strokeStyle = "#fff3cf"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(f.x, f.y, 39, 0, 7); ctx.stroke();
    ctx.fillStyle = BRASS; ctx.beginPath(); ctx.arc(f.x + 26, f.y - 26, 11, 0, 7); ctx.fill();
    text(ctx, "✓", f.x + 26, f.y - 25, 15, "#23180a", "center", 900);
  });
  // Lantern hint beam.
  if (run.hintTarget && nowMs < run.hintUntil && !run.found.has(run.hintTarget.objectId)) {
    const t = run.hintTarget;
    ctx.fillStyle = "rgba(255,205,110,.20)";
    ctx.beginPath(); ctx.moveTo(PANEL_W / 2, -6); ctx.lineTo(t.x - 52, t.y + 40); ctx.lineTo(t.x + 52, t.y + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#ffd97a"; ctx.lineWidth = 4; ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.arc(t.x, t.y, 44, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    box(ctx, t.x - 34, t.y - 72, 68, 26, "#3a2c14", "#ffd97a");
    text(ctx, "HINT", t.x, t.y - 58, 18, "#ffd97a", "center", 900);
  }
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.strokeRect(0, 0, PANEL_W, PANEL_H);
  box(ctx, 0, -34, label.length * 12 + 34, 30, "#10262c", BRASS);
  text(ctx, label, 14, -19, 19, BRASS, "left", 900);
  ctx.restore();
}

function lampIcon(ctx, x, y, lit) {
  ctx.fillStyle = lit ? "#ffd97a" : "#33424a";
  ctx.beginPath(); ctx.ellipse(x, y, 9, 14, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = lit ? BRASS : "#4a5a62"; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - 11, y - 18, 22, 34);
  ctx.beginPath(); ctx.moveTo(x - 11, y - 18); ctx.lineTo(x, y - 27); ctx.lineTo(x + 11, y - 18); ctx.stroke();
  if (!lit) { ctx.strokeStyle = "#8a4a3a"; ctx.beginPath(); ctx.moveTo(x - 11, y - 18); ctx.lineTo(x + 11, y + 16); ctx.stroke(); }
}

export function drawGallery(ctx, state, nowMs) {
  const run = state.run, gallery = GALLERIES[run.galleryIndex];
  ctx.fillStyle = BG; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  text(ctx, "LAST LIGHT ARCHIVE", 28, 28, 25, BRASS, "left", 900);
  text(ctx, "GALLERY " + (run.galleryIndex + 1) + "/9 · " + gallery.name.toUpperCase(), 28, 60, 18, INK);
  for (let i = 0; i < 6; i++) lampIcon(ctx, 386 + i * 30, 36, i < run.lamps);
  text(ctx, "LAMPS " + run.lamps + "/6", 386, 74, 20, run.lamps <= 2 ? "#ff9a7a" : INK, "left", 900);
  box(ctx, 548, 6, 184, 92, "#122e33", BRASS);
  text(ctx, "REMAIN", 640, 26, 19, DIM, "center", 900);
  text(ctx, String(remainCount(run)), 640, 68, 58, "#ffd97a", "center", 900);
  text(ctx, "FOUND " + run.found.size + "/" + run.forgeries.length, 758, 30, 23, INK, "left", 900);
  text(ctx, "COMBO ×" + comboMultiplier(run.combo), 758, 64, 27, run.combo >= 4 ? "#ffd97a" : INK, "left", 900);
  text(ctx, "TIMER " + formatClock(run.secondsLeft), 940, 30, 24, run.secondsLeft < 30 ? "#ff9a7a" : INK, "left", 900);
  text(ctx, "SCORE " + run.score, 940, 64, 24, INK, "left", 900);
  box(ctx, 1128, 14, 124, 66, "#3a2c14", BRASS);
  text(ctx, "HINT [H]", 1190, 36, 20, "#ffd97a", "center", 900);
  text(ctx, "-30s · combo ✕", 1190, 62, 16, DIM, "center");
  drawPanel(ctx, PANEL_LEFT, gallery, forgeScene(run.galleryIndex), run, "ARCHIVE COPY", nowMs);
  drawPanel(ctx, PANEL_RIGHT, gallery, forgedPanel(run.galleryIndex), run, "FORGED COPY — click the lies", nowMs);
  if (state.cursor) {
    const o = state.cursor.panel === 0 ? PANEL_LEFT : PANEL_RIGHT;
    ctx.strokeStyle = "#9fe8ff"; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(o.x + state.cursor.x, o.y + state.cursor.y, 30, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  }
  text(ctx, run.message, 28, 630, 21, INK);
  text(ctx, "Click either panel · wrong click = lamp dies + quarter goes dark forever · H hint · P pause · R restart · A atlas · arrows+Enter", 28, 664, 18, DIM);
  text(ctx, "137 forgeries · 9 galleries · 6 lamps each", 640, 694, 18, BRASS, "center", 900);
  if (state.paused) banner(ctx, "PAUSED", "Press P to keep hunting");
  if (run.status === "complete") banner(ctx, "GALLERY CLEARED ✓", "Medal earned · press N for the next gallery · A for atlas");
  if (run.status === "dark") banner(ctx, "THE LAMPS ARE OUT", "Run ended with " + remainCount(run) + " forgeries hidden · R retry (score reset) · A atlas");
  if (run.status === "timeout") banner(ctx, "TIME — DOORS CLOSE", remainCount(run) + " forgeries still hidden · R retry · A atlas");
}
function banner(ctx, title, sub) {
  ctx.fillStyle = "rgba(4,14,18,.78)"; ctx.fillRect(240, 272, 800, 150);
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3; ctx.strokeRect(240, 272, 800, 150);
  text(ctx, title, 640, 322, 44, "#ffd97a", "center", 900);
  text(ctx, sub, 640, 372, 21, INK, "center");
}

export function drawAtlas(ctx, state) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  text(ctx, "LAST LIGHT ARCHIVE — ATLAS OF 9 CLOSING GALLERIES", 640, 44, 32, BRASS, "center", 900);
  text(ctx, TOTAL_FORGERIES + " forgeries · 6 lamps per gallery · a wrong click darkens a quarter of the room forever", 640, 82, 20, DIM, "center");
  GALLERIES.forEach((g, i) => {
    const x = 48 + (i % 3) * 404, y = 116 + Math.floor(i / 3) * 168;
    const rec = state.records[i];
    box(ctx, x, y, 380, 148, g.wall, rec?.medal && rec.medal !== "-" ? BRASS : "#3a5a5e");
    text(ctx, (i + 1) + ". " + g.name, x + 18, y + 30, 24, INK, "left", 900);
    text(ctx, g.sub, x + 18, y + 60, 16, DIM);
    text(ctx, g.diffs + " forgeries · " + formatClock(g.seconds), x + 18, y + 92, 19, "#ffd97a");
    text(ctx, rec ? "FOUND " + rec.found + "/" + g.diffs + " · LAMPS " + rec.lamps + "/6" : "NOT ENTERED YET", x + 18, y + 122, 18, INK);
    if (rec?.medal && rec.medal !== "-") {
      ctx.fillStyle = BRASS; ctx.beginPath(); ctx.arc(x + 330, y + 74, 34, 0, 7); ctx.fill();
      text(ctx, rec.medal, x + 330, y + 76, 36, "#23180a", "center", 900);
    }
  });
  text(ctx, "Press 1-9 to enter a gallery · total score " + state.totalScore + " · L archive ledger", 640, 656, 22, INK, "center", 900);
  text(ctx, "Vanished · recoloured · recounted · reversed · shifted — five ways a copy can lie", 640, 690, 18, DIM, "center");
}

export function drawLedger(ctx, state) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  box(ctx, 190, 40, 900, 640, "#10262c", BRASS);
  text(ctx, "ARCHIVE LEDGER", 640, 92, 46, BRASS, "center", 900);
  text(ctx, "the last light, accounted for", 640, 132, 20, DIM, "center");
  GALLERIES.forEach((g, i) => {
    const rec = state.records[i], y = 176 + i * 40;
    text(ctx, (i + 1) + ". " + g.name, 250, y, 21, INK);
    text(ctx, rec ? rec.found + "/" + g.diffs + " found" : "—", 640, y, 21, DIM, "center");
    text(ctx, rec ? "lamps " + rec.lamps + "/6" : "", 790, y, 21, DIM, "center");
    text(ctx, rec?.medal ?? "-", 950, y, 28, "#ffd97a", "center", 900);
    text(ctx, rec ? String(rec.score) : "0", 1030, y, 21, INK, "right");
  });
  const foundTotal = state.records.reduce((s, r) => s + (r?.found ?? 0), 0);
  text(ctx, "TOTAL SCORE " + state.totalScore, 250, 560, 30, "#ffd97a", "left", 900);
  text(ctx, "FORGERIES " + foundTotal + "/" + TOTAL_FORGERIES, 1030, 560, 26, INK, "right", 900);
  text(ctx, "ACCURACY " + accuracyPercent(state.rightClicks, state.wrongClicks) + "% · BEST COMBO ×" + comboMultiplier(state.bestCombo) +
    " · HINTS " + state.hintsUsed + " · TIME " + formatClock(state.elapsed), 640, 604, 21, INK, "center");
  text(ctx, "A atlas · 1-9 replay a gallery · every wrong click cost a lamp that never came back", 640, 644, 18, DIM, "center");
}
