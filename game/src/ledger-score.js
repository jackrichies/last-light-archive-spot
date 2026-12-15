// Ledger & score: combo multipliers, completion bonuses, medals, accuracy.
export function comboMultiplier(combo) {
  return Math.min(5, 1 + Math.floor(combo / 2)); // x1, then x2..x5 on a streak
}

export function findPoints(combo) {
  return 100 * comboMultiplier(combo);
}

export function completionBonus(lampsLeft, secondsLeft) {
  return lampsLeft * 500 + Math.max(0, Math.floor(secondsLeft)) * 5;
}

export function medalFor(lampsLeft, secondsLeft, found, total) {
  if (found < total) return "-";
  if (lampsLeft >= 5 && secondsLeft >= 60) return "S";
  if (lampsLeft >= 4) return "A";
  if (lampsLeft >= 2) return "B";
  return "C";
}

export function accuracyPercent(rightClicks, wrongClicks) {
  const all = rightClicks + wrongClicks;
  return all === 0 ? 100 : Math.round((rightClicks / all) * 100);
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
