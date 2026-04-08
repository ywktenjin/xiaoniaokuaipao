export const GAME_WIDTH = 420;
export const GAME_HEIGHT = 720;

export const BIRD = {
  x: 110,
  width: 48,
  height: 34,
  gravity: 1880,
  jumpForce: 515,
  maxFallSpeed: 900,
  flapRotation: -24,
  fallRotation: 82
} as const;

export const PIPE = {
  width: 78,
  gapSize: 182,
  speed: 168,
  spacing: 220,
  minHeight: 90,
  spawnOffset: 150
} as const;

export const WORLD = {
  groundHeight: 118,
  cloudSpeed: 18,
  skylineSpeed: 38,
  floorSpeed: PIPE.speed,
  pipeCount: 4
} as const;
