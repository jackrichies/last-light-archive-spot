// Scene forge: seeded, deterministic dense object scenes for each gallery.
// Panel space is 560x460. Every object is named; the same seed always
// forges the same room, so the archive copy and the forgery share a truth.
import { GALLERIES } from "./galleries.js";

export const PANEL_W = 560;
export const PANEL_H = 460;
export const OBJECTS_PER_GALLERY = 56; // 8 columns x 7 rows of named objects

export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const EPITHETS = ["brass", "quiet", "amber", "velvet", "narrow", "patient",
  "gilded", "hollow", "scarlet", "winter", "sleeping", "honest"];

export function forgeScene(galleryIndex) {
  const gallery = GALLERIES[galleryIndex];
  const rand = seededRandom(gallery.seed);
  const objects = [];
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 8; col++) {
      const kind = gallery.kinds[Math.floor(rand() * gallery.kinds.length)];
      objects.push({
        id: row * 8 + col,
        name: EPITHETS[Math.floor(rand() * EPITHETS.length)] + " " + kind,
        kind,
        x: 42 + col * 68 + (rand() - 0.5) * 18,
        y: 44 + row * 62 + (rand() - 0.5) * 14,
        size: 21 + rand() * 9 - galleryIndex * 0.7,
        color: gallery.palette[Math.floor(rand() * gallery.palette.length)],
        count: 2 + Math.floor(rand() * 4), // pips/stars/dots drawn on the object
        flip: rand() < 0.5 ? 1 : -1,
        tilt: (rand() - 0.5) * 0.16,
      });
    }
  }
  return objects;
}

export function quadrantOf(x, y) {
  return (y >= PANEL_H / 2 ? 2 : 0) + (x >= PANEL_W / 2 ? 1 : 0);
}
export const QUADRANT_NAMES = ["upper-left", "upper-right", "lower-left", "lower-right"];
