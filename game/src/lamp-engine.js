// Lamp engine: the irreversible rule. A wrong click permanently snuffs one
// of the gallery's 6 lamps and darkens that quadrant in BOTH panels forever.
// A lantern hint reveals one forgery but burns 30 seconds and breaks combo.
import { GALLERIES, TOTAL_LAMPS, HINT_COST_SECONDS } from "./galleries.js";
import { forgeForgeries } from "./forgery-mutations.js";
import { quadrantOf } from "./scene-forge.js";
import { findPoints, completionBonus, medalFor } from "./ledger-score.js";

export const HIT_RADIUS = 36;

export function newRun(galleryIndex) {
  const gallery = GALLERIES[galleryIndex];
  return {
    galleryIndex,
    forgeries: forgeForgeries(galleryIndex),
    found: new Set(),
    lamps: TOTAL_LAMPS,
    darkQuadrants: new Set(),
    combo: 0,
    bestCombo: 0,
    score: 0,
    secondsLeft: gallery.seconds,
    rightClicks: 0,
    wrongClicks: 0,
    hintsUsed: 0,
    hintTarget: null,
    hintUntil: 0,
    status: "playing", // playing | complete | dark | timeout
    message: "Find every forgery. A wrong click snuffs a lamp forever.",
  };
}

export function remainCount(run) {
  return run.forgeries.length - run.found.size;
}

// Click in panel space (either panel; coordinates are shared). Returns event.
export function clickPanel(run, x, y) {
  if (run.status !== "playing") return { kind: "ignored" };
  const hit = run.forgeries.find((f) =>
    !run.found.has(f.objectId) && Math.hypot(f.x - x, f.y - y) <= HIT_RADIUS);
  if (hit) {
    run.found.add(hit.objectId);
    run.combo += 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    run.rightClicks += 1;
    const points = findPoints(run.combo);
    run.score += points;
    run.message = "Forgery marked: the " + hit.name + " was " + hit.type + ". +" + points;
    if (remainCount(run) === 0) finishGallery(run);
    return { kind: "found", forgery: hit, points };
  }
  // Wrong: one lamp dies, that quadrant goes dark in both panels, combo ends.
  run.wrongClicks += 1;
  run.combo = 0;
  run.lamps -= 1;
  const quadrant = quadrantOf(x, y);
  run.darkQuadrants.add(quadrant);
  run.message = "Wrong. A lamp dies and that quarter of the room goes dark for good.";
  if (run.lamps <= 0) {
    run.status = "dark";
    run.message = "The last lamp is out. This gallery closes in darkness.";
  }
  return { kind: "wrong", quadrant, lampsLeft: run.lamps };
}

export function useHint(run, nowMs) {
  if (run.status !== "playing" || remainCount(run) === 0) return null;
  const target = run.forgeries.find((f) => !run.found.has(f.objectId));
  run.secondsLeft -= HINT_COST_SECONDS;
  run.combo = 0;
  run.hintsUsed += 1;
  run.hintTarget = target;
  run.hintUntil = nowMs + 3200;
  run.message = "Lantern hint: -" + HINT_COST_SECONDS + "s, combo broken. One forgery glows.";
  if (run.secondsLeft <= 0) { run.secondsLeft = 0; run.status = "timeout"; }
  return target;
}

export function tickClock(run, dtSeconds) {
  if (run.status !== "playing") return;
  run.secondsLeft -= dtSeconds;
  if (run.secondsLeft <= 0) {
    run.secondsLeft = 0;
    run.status = "timeout";
    run.message = "Time. The gallery doors close with forgeries still hidden.";
  }
}

function finishGallery(run) {
  const bonus = completionBonus(run.lamps, run.secondsLeft);
  run.score += bonus;
  run.status = "complete";
  run.message = "Gallery cleared. Bonus +" + bonus + " (lamps x500 + time).";
}

export function runMedal(run) {
  return medalFor(run.lamps, run.secondsLeft, run.found.size, run.forgeries.length);
}
