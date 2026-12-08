// All gameplay tuning numbers and budgets live here rather than buried inside modules.

// Ad network build targets: one build = one HTML file with its own adapter (src/networks/<name>.js).
export const NETWORKS = ['preview', 'meta', 'google', 'mraid'];

// Budgets enforced by scripts/build.mjs (file size) and the ?debug overlay (frame cost).
export const BUDGET = {
  htmlBytes: 700 * 1024, // uncompressed single HTML file; ad networks allow 2–5 MB, keeping plenty of headroom
  drawCalls: 60,
  triangles: 60_000,
};

export const CONFIG = {
  storeUrl: 'https://example.com/store', // replaced per campaign
  render: { maxPixelRatio: 2, fov: { portrait: 62, landscape: 46 }, maxFrameSeconds: 1 / 20 },
  flow: { introSeconds: 1.4, timeLimit: 30, strikeAfterKills: 3, endCardDelay: 1.3, hintAfterIdle: 2.5 },
  player: { hp: 100, fireInterval: 0.11, damage: 12, turnSpeed: 7, aimTolerance: 0.25, hitRadius: 2.2 },
  enemies: {
    count: 5,
    hp: 100,
    speed: 2.4,
    stopDistance: 11.5,
    fireRange: 32, // start firing once within this distance
    fireInterval: [1.6, 2.8], // jitter range so enemy volleys don't fire in lockstep
    damage: 4,
    spread: 1.6,
    hitRadius: 2.2,
    pickRadius: 0.22, // fraction of screen width: taps within this radius snap to an enemy
  },
  projectiles: { capacity: 96, speed: 46, missileSpeed: 30 },
  particles: { capacity: 360 },
  camera: { offset: [0, 7.2, 10.5], lookAhead: [0, 2.8, -12], introFrom: [0, 24, 34], shakeDecay: 2.8 },
};
