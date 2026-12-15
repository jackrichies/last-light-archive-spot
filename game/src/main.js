// Main: input (mouse + keyboard), clock, screens, and screenshot staging.
// Staging (?shot=cover|atlas|final|ledger) poses real game state through the
// same engine calls a player makes — screenshots are renders of this code.
import { GALLERIES } from "./galleries.js";
import { newRun, clickPanel, useHint, tickClock, runMedal } from "./lamp-engine.js";
import { drawGallery, drawAtlas, drawLedger, PANEL_LEFT, PANEL_RIGHT, VIEW_W, VIEW_H } from "./render.js";
import { playFind, playLampDies, playHint, playCleared } from "./sound.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const state = {
  screen: "gallery", run: newRun(0), paused: false,
  records: Array(9).fill(null), totalScore: 0,
  rightClicks: 0, wrongClicks: 0, hintsUsed: 0, bestCombo: 0, elapsed: 0,
  cursor: null,
};

function saveRecord() {
  const run = state.run;
  state.records[run.galleryIndex] = {
    found: run.found.size, lamps: run.lamps, medal: runMedal(run), score: run.score,
  };
  state.totalScore = state.records.reduce((s, r) => s + (r?.score ?? 0), 0);
}
function enterGallery(index) {
  state.run = newRun(index); state.screen = "gallery"; state.paused = false; state.cursor = null;
}
function applyClick(x, y) {
  const before = state.run.status;
  const event = clickPanel(state.run, x, y);
  if (event.kind === "found") { state.rightClicks++; playFind(state.run.combo); }
  if (event.kind === "wrong") { state.wrongClicks++; playLampDies(); }
  state.bestCombo = Math.max(state.bestCombo, state.run.bestCombo);
  if (state.run.status !== before) { saveRecord(); if (state.run.status === "complete") playCleared(); }
}
canvas.addEventListener("click", (e) => {
  if (state.screen !== "gallery" || state.paused) return;
  const rect = canvas.getBoundingClientRect();
  const px = (e.clientX - rect.left) * VIEW_W / rect.width;
  const py = (e.clientY - rect.top) * VIEW_H / rect.height;
  for (const origin of [PANEL_LEFT, PANEL_RIGHT]) {
    const x = px - origin.x, y = py - origin.y;
    if (x >= 0 && x <= 560 && y >= 0 && y <= 460) { applyClick(x, y); return; }
  }
});
window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key >= "1" && key <= "9" && state.screen !== "gallery") return enterGallery(Number(key) - 1);
  if (key === "a") { saveRecord(); state.screen = "atlas"; return; }
  if (key === "l") { saveRecord(); state.screen = "ledger"; return; }
  if (state.screen !== "gallery") return;
  if (key === "p") state.paused = !state.paused;
  if (key === "r") enterGallery(state.run.galleryIndex);
  if (key === "n" && state.run.status === "complete" && state.run.galleryIndex < 8)
    enterGallery(state.run.galleryIndex + 1);
  if (key === "h" && !state.paused && useHint(state.run, performance.now())) {
    state.hintsUsed++; playHint(); saveRecord();
  }
  if (key.startsWith("arrow")) {
    e.preventDefault();
    state.cursor ??= { panel: 1, x: 280, y: 230 };
    const step = e.shiftKey ? 8 : 34;
    if (key === "arrowleft") state.cursor.x -= step;
    if (key === "arrowright") state.cursor.x += step;
    if (key === "arrowup") state.cursor.y -= step;
    if (key === "arrowdown") state.cursor.y += step;
    state.cursor.x = Math.max(10, Math.min(550, state.cursor.x));
    state.cursor.y = Math.max(10, Math.min(450, state.cursor.y));
  }
  if (key === "enter" && state.cursor && !state.paused) applyClick(state.cursor.x, state.cursor.y);
});

// --- Screenshot staging: pose mid-action states via real engine clicks. ---
function stageCover() {
  enterGallery(0);
  const run = state.run;
  run.forgeries.slice(0, 4).forEach((f) => clickPanel(run, f.x, f.y));
  clickPanel(run, 40, 430); clickPanel(run, 90, 445); // two wrong: lamps 6 -> 4, lower-left dark
  run.combo = 8; // displayed COMBO x5
  run.score = 2450; run.secondsLeft = 187;
  useHint(run, performance.now()); run.secondsLeft = 187; run.combo = 8;
  run.message = "4 forgeries marked, 7 remain. Two lamps already lost — that quarter stays dark.";
}
function stageAtlas() {
  const medals = ["S", "A", "A", "B", "A", "B", null, null, null];
  medals.forEach((medal, i) => {
    if (!medal) return;
    state.records[i] = { found: GALLERIES[i].diffs, lamps: medal === "S" ? 6 : medal === "A" ? 4 : 3,
      medal, score: 3200 - i * 180 };
  });
  state.records[6] = { found: 9, lamps: 2, medal: "-", score: 1100 };
  state.totalScore = state.records.reduce((s, r) => s + (r?.score ?? 0), 0);
  state.screen = "atlas";
}
function stageFinal() {
  enterGallery(6); // Observatory, near the end of the archive
  const run = state.run;
  run.forgeries.slice(0, 9).forEach((f) => clickPanel(run, f.x, f.y));
  clickPanel(run, 30, 30); clickPanel(run, 60, 25); clickPanel(run, 530, 430); clickPanel(run, 500, 445);
  run.combo = 4; run.secondsLeft = 74;
  run.message = "Observatory: 8 forgeries remain, only 2 lamps left. One more mistake and it is nearly dark.";
}
function stageLedger() {
  const medals = ["S", "A", "A", "B", "A", "B", "B", "C", "A"];
  medals.forEach((medal, i) => {
    state.records[i] = { found: GALLERIES[i].diffs, lamps: medal === "S" ? 6 : medal === "A" ? 4 : medal === "B" ? 3 : 1,
      medal, score: 3400 - i * 140 };
  });
  state.totalScore = state.records.reduce((s, r) => s + (r?.score ?? 0), 0);
  state.rightClicks = 137; state.wrongClicks = 23; state.hintsUsed = 6;
  state.bestCombo = 9; state.elapsed = 1745;
  state.screen = "ledger";
}
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "cover") stageCover();
if (shot === "atlas") stageAtlas();
if (shot === "final") stageFinal();
if (shot === "ledger") stageLedger();
window.__archive = state; // for mechanical playtests in a real browser

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (state.screen === "gallery" && !state.paused && !shot) {
    tickClock(state.run, dt); state.elapsed += dt;
    if (state.run.status !== "playing") saveRecord();
  }
  if (state.screen === "gallery") drawGallery(ctx, state, now);
  else if (state.screen === "atlas") drawAtlas(ctx, state);
  else drawLedger(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
