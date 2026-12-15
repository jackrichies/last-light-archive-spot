// The nine closing galleries of the Last Light Archive.
// Difference counts are real: 11+13+14+15+15+16+17+18+18 = 137 forgeries.
export const GALLERIES = [
  { name: "Portrait Gallery", sub: "faces that blink when unwatched", diffs: 11, seconds: 240, seed: 1101,
    wall: "#173a3a", wall2: "#0e2a2e", floor: "#3a2a1c", accent: "#e8b34b",
    kinds: ["face", "frame", "candle", "key", "clock", "flower", "book", "lamp"],
    palette: ["#e8b34b", "#c96f4a", "#7fb5a3", "#e6d7b8", "#9a5b8f", "#d94f3d"] },
  { name: "Harbour at Dusk", sub: "boats counted twice, once by the tide", diffs: 13, seconds: 230, seed: 2202,
    wall: "#1b3550", wall2: "#12263c", floor: "#2c2118", accent: "#f0a24a",
    kinds: ["boat", "lamp", "fish", "shell", "star", "bottle", "moon", "key"],
    palette: ["#f0a24a", "#5fb0c9", "#e6d7b8", "#d96a4a", "#7fb5a3", "#e8d44b"] },
  { name: "Bakery Kitchen", sub: "every loaf signed by its baker", diffs: 14, seconds: 220, seed: 3303,
    wall: "#3d2c1e", wall2: "#2c1f14", floor: "#241812", accent: "#e8b34b",
    kinds: ["loaf", "cup", "jar", "flower", "clock", "candle", "book", "key"],
    palette: ["#e0a458", "#c96f4a", "#e6d7b8", "#8fae6b", "#d94f3d", "#7fb5a3"] },
  { name: "Glasshouse", sub: "leaves that lean toward no sun", diffs: 15, seconds: 210, seed: 4404,
    wall: "#1e4034", wall2: "#143028", floor: "#2a2416", accent: "#bfe08a",
    kinds: ["leaf", "flower", "jar", "butterfly", "cup", "lamp", "shell", "star"],
    palette: ["#8fce6b", "#e8b34b", "#e88bb0", "#bfe08a", "#5fb0c9", "#e6d7b8"] },
  { name: "Night Train Carriage", sub: "passengers who never arrive", diffs: 15, seconds: 200, seed: 5505,
    wall: "#2c2440", wall2: "#1e1830", floor: "#201812", accent: "#e8b34b",
    kinds: ["face", "lamp", "book", "cup", "moon", "star", "key", "clock"],
    palette: ["#c9a24b", "#8f7fd9", "#e6d7b8", "#5fb0c9", "#d96a8b", "#7fb5a3"] },
  { name: "Lantern Market", sub: "prices written in disappearing ink", diffs: 16, seconds: 190, seed: 6606,
    wall: "#40231e", wall2: "#2e1814", floor: "#241612", accent: "#ffb04a",
    kinds: ["lamp", "jar", "umbrella", "fish", "flower", "bottle", "star", "shell"],
    palette: ["#ffb04a", "#d94f3d", "#e8d44b", "#7fb5a3", "#e88bb0", "#5fb0c9"] },
  { name: "Observatory", sub: "stars catalogued before they existed", diffs: 17, seconds: 180, seed: 7707,
    wall: "#141c38", wall2: "#0c1226", floor: "#1c1a26", accent: "#9fd8e8",
    kinds: ["planet", "star", "moon", "clock", "book", "lamp", "key", "face"],
    palette: ["#9fd8e8", "#e8b34b", "#b8a8e8", "#e6d7b8", "#d96a8b", "#7fe0c3"] },
  { name: "Aquarium Vault", sub: "fish that swim through the glass", diffs: 18, seconds: 170, seed: 8808,
    wall: "#0f3442", wall2: "#09242e", floor: "#16241e", accent: "#6be0c9",
    kinds: ["fish", "shell", "star", "leaf", "jar", "moon", "bottle", "flower"],
    palette: ["#6be0c9", "#f0a24a", "#e88bb0", "#9fd8e8", "#e8d44b", "#7fb5a3"] },
  { name: "Forbidden Library", sub: "the last room, the last light", diffs: 18, seconds: 160, seed: 9909,
    wall: "#33241a", wall2: "#231812", floor: "#1a120c", accent: "#e8b34b",
    kinds: ["book", "candle", "key", "clock", "face", "lamp", "moon", "planet"],
    palette: ["#c96f4a", "#e8b34b", "#7fb5a3", "#9a5b8f", "#e6d7b8", "#d94f3d"] },
];

export const TOTAL_FORGERIES = GALLERIES.reduce((sum, g) => sum + g.diffs, 0); // 137
export const TOTAL_LAMPS = 6;
export const HINT_COST_SECONDS = 30;
