// Forgery mutations: the five ways the copy lies. Each gallery's forgeries
// are chosen by seed on distinct objects, cycling all five mutation types.
import { GALLERIES } from "./galleries.js";
import { forgeScene, seededRandom } from "./scene-forge.js";

export const MUTATION_TYPES = ["vanished", "recoloured", "recounted", "reversed", "shifted"];

export function forgeForgeries(galleryIndex) {
  const gallery = GALLERIES[galleryIndex];
  const scene = forgeScene(galleryIndex);
  const rand = seededRandom(gallery.seed * 7 + 13);
  const order = scene.map((o) => o.id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const shift = Math.max(13, 30 - galleryIndex * 2); // later galleries shift subtler
  return order.slice(0, gallery.diffs).map((objectId, n) => {
    const type = MUTATION_TYPES[n % MUTATION_TYPES.length];
    const base = scene[objectId];
    const mutated = { ...base };
    if (type === "vanished") mutated.vanished = true;
    if (type === "recoloured") {
      const others = gallery.palette.filter((c) => c !== base.color);
      mutated.color = others[Math.floor(rand() * others.length)];
    }
    if (type === "recounted") mutated.count = base.count >= 5 ? base.count - 2 : base.count + 2;
    if (type === "reversed") mutated.flip = -base.flip;
    if (type === "shifted") {
      mutated.x = base.x + (base.x > 280 ? -shift : shift);
      mutated.y = base.y + (rand() < 0.5 ? -shift / 2 : shift / 2);
    }
    return { objectId, type, name: base.name, x: base.x, y: base.y, mutated };
  });
}

// The forged panel: original objects with each mutation applied in place.
export function forgedPanel(galleryIndex) {
  const scene = forgeScene(galleryIndex);
  const byId = new Map(forgeForgeries(galleryIndex).map((f) => [f.objectId, f.mutated]));
  return scene.map((o) => byId.get(o.id) ?? o);
}

export function countAllForgeries() {
  return GALLERIES.map((_, i) => forgeForgeries(i).length);
}
