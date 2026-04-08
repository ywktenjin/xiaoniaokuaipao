import { BIRD, PIPE } from '../config';
import type { BirdState, Difficulty } from './meta';

export type Bounds = { left: number; right: number; top: number; bottom: number };

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function getBirdX(bird: BirdState) {
  return BIRD.x + bird.dashOffset;
}

export function getBirdWidth(bird: BirdState) {
  return BIRD.width * bird.scale;
}

export function getBirdHeight(bird: BirdState) {
  return BIRD.height * bird.scale;
}

export function getBirdBounds(bird: BirdState): Bounds {
  const paddingX = 6;
  const paddingY = 5;
  const x = getBirdX(bird);
  const width = getBirdWidth(bird);
  const height = getBirdHeight(bird);
  const scaledPaddingX = Math.max(1.5, paddingX * bird.scale);
  const scaledPaddingY = Math.max(1.5, paddingY * bird.scale);

  return {
    left: x + scaledPaddingX,
    right: x + width - scaledPaddingX,
    top: bird.y + scaledPaddingY,
    bottom: bird.y + height - scaledPaddingY
  };
}

export function intersects(a: Bounds, b: Bounds) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

export function randomGapTop(floorY: number, difficulty: Difficulty) {
  const baseMin = PIPE.minHeight;
  const baseMax = floorY - PIPE.gapSize - baseMin;
  const center = baseMin + (baseMax - baseMin) / 2;
  const spread = (baseMax - baseMin) * (0.22 + difficulty.obstacleTightness * 0.74);
  const min = Math.max(baseMin, center - spread / 2);
  const max = Math.min(baseMax, center + spread / 2);
  return min + Math.random() * Math.max(1, max - min);
}

export function updateBirdMotion(
  bird: BirdState,
  delta: number,
  gravityScale: number,
  floorY: number,
  jetTimer: number
) {
  const jetGravityFactor = jetTimer > 0 ? 0.28 : 1;
  bird.velocityY = clamp(
    bird.velocityY + BIRD.gravity * gravityScale * jetGravityFactor * delta,
    -BIRD.jumpForce * 1.6,
    BIRD.maxFallSpeed * Math.max(1, gravityScale * 0.9)
  );

  if (jetTimer > 0) {
    bird.velocityY = Math.min(bird.velocityY, -130);
  }

  bird.y += bird.velocityY * delta;
  bird.rotation = clamp(
    bird.rotation + (bird.velocityY > 0 ? 220 : -350) * delta,
    BIRD.flapRotation,
    BIRD.fallRotation
  );

  if (bird.y < 0) {
    bird.y = 0;
    bird.velocityY = 0;
  }

  const birdHeight = getBirdHeight(bird);
  if (bird.y + birdHeight >= floorY) {
    bird.y = floorY - birdHeight;
    return true;
  }

  return false;
}
