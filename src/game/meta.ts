export type GameState = 'ready' | 'running' | 'gameover';
export type Theme = 'classic' | 'mecha' | 'sunset' | 'sakura' | 'lava';
export type Skin = Theme;
export type PowerupType = 'jet' | 'boost' | 'shield';

export type BirdState = {
  y: number;
  velocityY: number;
  rotation: number;
  dashOffset: number;
  scale: number;
};

export type PipePair = {
  x: number;
  gapTop: number;
  passed: boolean;
};

export type Difficulty = {
  gravityScale: number;
  obstacleTightness: number;
  jumpScale: number;
  spacingScale: number;
};

export type Powerup = {
  id: number;
  type: PowerupType;
  x: number;
  y: number;
  size: number;
  active: boolean;
};

export const THEMES: Array<{ id: Theme; name: string }> = [
  { id: 'classic', name: '经典草地' },
  { id: 'mecha', name: '机甲都市' },
  { id: 'sunset', name: '落日沙海' },
  { id: 'sakura', name: '樱空之城' },
  { id: 'lava', name: '熔岩工厂' }
];

export const SKINS: Array<{ id: Skin; name: string; title: string; desc: string }> = [
  { id: 'classic', name: '经典黄羽', title: '圆润原版', desc: '金黄色小鸟，轻松卡通。' },
  { id: 'mecha', name: '机甲银翼', title: '机械装甲', desc: '冷光金属外壳和科技感高光。' },
  { id: 'sunset', name: '暮光铜羽', title: '落日铜鸟', desc: '暖橙色机身，像夕阳镀层。' },
  { id: 'sakura', name: '樱粉轻羽', title: '樱花少女', desc: '粉白主色，轻盈柔和。' },
  { id: 'lava', name: '熔岩战鸟', title: '重装火翼', desc: '炽热装甲与熔炉核心。' }
];

export const POWERUP_META: Record<PowerupType, { label: string; size: number; duration?: number; svg: string }> = {
  jet: {
    label: '喷射',
    size: 50,
    duration: 1.1,
    svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3l6 6-5 2-3 6-3-3-4 1 1-4-3-3 6-3 2-5z"/></svg>`
  },
  boost: {
    label: '变小',
    size: 50,
    duration: 2,
    svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h10l-3-3 2-2 7 7-7 7-2-2 3-3H4v-4zm0 8h8v3H4v-3zm0-11h6v3H4V5z"/></svg>`
  },
  shield: {
    label: '免死一次',
    size: 50,
    svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 3v6c0 5-3.4 9.6-7 11-3.6-1.4-7-6-7-11V5l7-3zm0 4.2L8 7.9v3c0 3.6 2.1 6.7 4 7.8 1.9-1.1 4-4.2 4-7.8v-3l-4-1.7z"/></svg>`
  }
};
