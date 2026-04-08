import './styles.css';
import { BIRD, GAME_HEIGHT, GAME_WIDTH, PIPE, WORLD } from './config';
import { createMusicController } from './audio/music';
import {
  clamp,
  getBirdBounds,
  getBirdX,
  intersects,
  randomGapTop,
  type Bounds,
  updateBirdMotion
} from './game/physics';
import {
  POWERUP_META,
  SKINS,
  THEMES,
  type BirdState,
  type Difficulty,
  type GameState,
  type PipePair,
  type Powerup,
  type PowerupType,
  type Skin,
  type Theme
} from './game/meta';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root not found');

app.innerHTML = `
  <main class="page-shell">
    <div class="launch-screen visible" data-launch-screen>
      <div class="launch-panel">
        <p class="launch-tag">准备起飞</p>
        <h2>小鸟快跑！</h2>
        <p>点击开始游戏，穿过管道、保持节奏，看看你能飞多远。</p>
        <button class="launch-button" type="button" data-launch-button>点击开始游戏</button>
      </div>
    </div>
    <section class="game-card">
      <div class="game-shell">
        <div class="game-titlebar">
          <p class="game-theme-name" data-theme-kicker>落日沙海</p>
        </div>
        <div class="game-frame" data-frame>
          <div class="backdrop aura"></div>
          <div class="backdrop orb"></div>
          <div class="backdrop ring ring-a"></div>
          <div class="backdrop ring ring-b"></div>
          <div class="backdrop spark spark-a"></div>
          <div class="backdrop spark spark-b"></div>
          <div class="backdrop spark spark-c"></div>
          <div class="backdrop horizon-grid"></div>
          <div class="backdrop skyline skyline-back"></div>
          <div class="backdrop skyline skyline-front"></div>
          <div class="backdrop ridge ridge-back"></div>
          <div class="backdrop ridge ridge-front"></div>
          <div class="backdrop cloud cloud-a"></div>
          <div class="backdrop cloud cloud-b"></div>
          <div class="backdrop cloud cloud-c"></div>
          <div class="backdrop petal petal-a"></div>
          <div class="backdrop petal petal-b"></div>
          <div class="backdrop ember ember-a"></div>
          <div class="backdrop ember ember-b"></div>
          <div class="backdrop cockpit cockpit-left"></div>
          <div class="backdrop cockpit cockpit-right"></div>
          <div class="backdrop floor-glow"></div>

          <div class="menu-wrap">
            <button class="menu-button" type="button" data-open-menu>菜单</button>
          </div>

          <div class="pipe-layer" data-pipes></div>
          <div class="powerup-layer" data-powerups></div>

          <div class="bird" data-bird>
            <div class="bird-eye"></div>
            <div class="bird-beak"></div>
            <div class="bird-wing"></div>
          </div>

          <div class="ground" data-ground></div>

          <div class="scoreboard">
            <span class="score-label">得分</span>
            <strong class="score-value" data-score>0</strong>
          </div>
          <div class="status-bar" data-status-bar></div>

          <div class="overlay visible" data-overlay>
            <div class="panel">
              <p class="panel-tag" data-panel-tag>点击开始</p>
              <h2 data-panel-title>让小鸟继续飞</h2>
              <p data-panel-text>点击、轻触或按空格键起飞，穿过管道就能得分。</p>
            </div>
          </div>

          <div class="settings-modal" data-menu-modal hidden>
            <div class="settings-backdrop" data-close-menu></div>
            <div class="menu-panel">
              <p class="settings-kicker">游戏菜单</p>
              <h3>选择操作</h3>
              <div class="menu-list">
                <button class="menu-list-item" type="button" data-menu-action="continue">继续</button>
                <button class="menu-list-item" type="button" data-menu-action="difficulty">难度</button>
                <button class="menu-list-item" type="button" data-menu-action="music">音乐</button>
                <button class="menu-list-item" type="button" data-menu-action="theme">主题</button>
                <button class="menu-list-item" type="button" data-menu-action="skin">皮肤</button>
              </div>
            </div>
          </div>

          <div class="settings-modal" data-difficulty-modal hidden>
            <div class="settings-backdrop" data-close-difficulty></div>
            <div class="settings-panel difficulty-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">难度设置</p>
                  <h3>拖动滑块调整挑战强度</h3>
                </div>
                <button class="close-button" type="button" data-close-difficulty>关闭</button>
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>阻碍物高度变化</span><strong data-obstacle-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-obstacle-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>重力下降速度</span><strong data-gravity-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-gravity-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>弹跳高度</span><strong data-jump-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-jump-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>阻碍物之间的间距</span><strong data-spacing-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-spacing-slider />
              </div>
            </div>
          </div>

          <div class="settings-modal" data-music-modal hidden>
            <div class="settings-backdrop" data-close-music></div>
            <div class="settings-panel difficulty-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">音乐设置</p>
                  <h3>拖动滑块调整背景音乐音量</h3>
                </div>
                <button class="close-button" type="button" data-close-music>关闭</button>
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>背景音乐音量</span><strong data-music-value>38%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="38" data-music-slider />
              </div>
            </div>
          </div>

          <div class="settings-modal" data-theme-modal hidden>
            <div class="settings-backdrop" data-close-theme></div>
            <div class="settings-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">场景主题</p>
                  <h3>选择游戏场景</h3>
                </div>
                <button class="close-button" type="button" data-close-theme>关闭</button>
              </div>
              <div class="theme-grid">
                ${THEMES.map((theme) => `
                  <button class="theme-card" type="button" data-theme-option="${theme.id}">
                    <span class="theme-chip">${theme.name}</span>
                    <strong>${theme.name}</strong>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="settings-modal" data-skin-modal hidden>
            <div class="settings-backdrop" data-close-skin></div>
            <div class="settings-panel skin-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">飞鸟皮肤</p>
                  <h3>选择小鸟外观</h3>
                </div>
                <button class="close-button" type="button" data-close-skin>关闭</button>
              </div>
              <div class="skin-carousel">
                <button class="carousel-button" type="button" data-skin-nav="prev">&lsaquo;</button>
                <div class="skin-preview-card">
                  <div class="skin-preview-stage">
                    <div class="skin-preview-bird bird" data-skin-preview-bird>
                      <div class="bird-eye"></div>
                      <div class="bird-beak"></div>
                      <div class="bird-wing"></div>
                    </div>
                  </div>
                  <div class="skin-preview-copy">
                    <span class="theme-chip" data-skin-name></span>
                    <strong data-skin-title></strong>
                    <span data-skin-desc></span>
                    <button class="launch-button skin-apply-button" type="button" data-apply-skin>使用这款皮肤</button>
                  </div>
                </div>
                <button class="carousel-button" type="button" data-skin-nav="next">&rsaquo;</button>
              </div>
              <div class="carousel-dots">
                ${SKINS.map((skin, index) => `<button class="carousel-dot" type="button" data-skin-jump="${index}" aria-label="预览${skin.name}"></button>`).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="controls">
          <span>操作方式</span>
          <p>点击、轻触或按 <kbd>空格键</kbd></p>
        </div>
      </div>
    </section>
  </main>
`;

function required<T extends Element>(selector: string) {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Missing element: ${selector}`);
  return node;
}

const frame = required<HTMLElement>('[data-frame]');
const birdElement = required<HTMLElement>('[data-bird]');
const pipeLayer = required<HTMLElement>('[data-pipes]');
const powerupLayer = required<HTMLElement>('[data-powerups]');
const scoreValue = required<HTMLElement>('[data-score]');
const scoreboard = required<HTMLElement>('.scoreboard');
const statusBar = required<HTMLElement>('[data-status-bar]');
const overlay = required<HTMLElement>('[data-overlay]');
const panelTag = required<HTMLElement>('[data-panel-tag]');
const panelTitle = required<HTMLElement>('[data-panel-title]');
const panelText = required<HTMLElement>('[data-panel-text]');
const ground = required<HTMLElement>('[data-ground]');
const launchScreen = required<HTMLElement>('[data-launch-screen]');
const launchButton = required<HTMLButtonElement>('[data-launch-button]');
const themeKicker = required<HTMLElement>('[data-theme-kicker]');
const menuModal = required<HTMLElement>('[data-menu-modal]');
const difficultyModal = required<HTMLElement>('[data-difficulty-modal]');
const musicModal = required<HTMLElement>('[data-music-modal]');
const themeModal = required<HTMLElement>('[data-theme-modal]');
const skinModal = required<HTMLElement>('[data-skin-modal]');
const skinPreviewBird = required<HTMLElement>('[data-skin-preview-bird]');
const skinName = required<HTMLElement>('[data-skin-name]');
const skinTitle = required<HTMLElement>('[data-skin-title]');
const skinDesc = required<HTMLElement>('[data-skin-desc]');
const applySkinButton = required<HTMLButtonElement>('[data-apply-skin]');
const openMenuButton = required<HTMLButtonElement>('[data-open-menu]');
const obstacleSlider = required<HTMLInputElement>('[data-obstacle-slider]');
const gravitySlider = required<HTMLInputElement>('[data-gravity-slider]');
const jumpSlider = required<HTMLInputElement>('[data-jump-slider]');
const spacingSlider = required<HTMLInputElement>('[data-spacing-slider]');
const musicSlider = required<HTMLInputElement>('[data-music-slider]');
const obstacleValue = required<HTMLElement>('[data-obstacle-value]');
const gravityValue = required<HTMLElement>('[data-gravity-value]');
const jumpValue = required<HTMLElement>('[data-jump-value]');
const spacingValue = required<HTMLElement>('[data-spacing-value]');
const musicValue = required<HTMLElement>('[data-music-value]');

const closeMenuNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-close-menu]'));
const closeDifficultyNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-close-difficulty]'));
const closeMusicNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-close-music]'));
const closeThemeNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-close-theme]'));
const closeSkinNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-close-skin]'));
const menuActions = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-menu-action]'));
const themeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-option]'));
const skinNavButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-skin-nav]'));
const skinJumpButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-skin-jump]'));

const floorY = GAME_HEIGHT - WORLD.groundHeight;
const pipeElements = Array.from({ length: WORLD.pipeCount }, () => createPipePair());
const music = createMusicController(0.38);

let state: GameState = 'ready';
let score = 0;
let lastTime = 0;
let worldOffset = 0;
let groundOffset = 0;
let currentTheme: Theme = 'sunset';
let currentSkin: Skin = 'sunset';
let menuOpen = false;
let difficultyOpen = false;
let musicOpen = false;
let themeOpen = false;
let skinOpen = false;
let skinPreviewIndex = SKINS.findIndex((skin) => skin.id === currentSkin);
let nextPowerupId = 1;
let jetTimer = 0;
let boostTimer = 0;
let shieldCharges = 0;
let shieldPhaseActive = false;
let shieldPassPipe: PipePair | null = null;
let shakeTimer = 0;

const difficulty: Difficulty = {
  gravityScale: 1.375,
  obstacleTightness: 0.5,
  jumpScale: 1,
  spacingScale: 1.25
};

const bird: BirdState = {
  y: GAME_HEIGHT * 0.42,
  velocityY: 0,
  rotation: 0,
  dashOffset: 0,
  scale: 1
};

const pipes: PipePair[] = [];
const powerups: Powerup[] = [];
const powerupElements = new Map<number, HTMLElement>();

function setOverlay(tag: string, title: string, text: string, visible: boolean) {
  panelTag.textContent = tag;
  panelTitle.textContent = title;
  panelText.textContent = text;
  overlay.classList.toggle('visible', visible);
}

function playTone(frequency: number, duration: number, type: OscillatorType, volume: number, delay = 0) {
  const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return;
  const audio = new AudioContextCtor();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime + delay;
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

function playPickupSound(type: PowerupType) {
  if (type === 'jet') {
    playTone(520, 0.09, 'sawtooth', 0.05);
    playTone(760, 0.12, 'triangle', 0.05, 0.05);
  } else if (type === 'boost') {
    playTone(410, 0.08, 'square', 0.05);
    playTone(580, 0.08, 'square', 0.05, 0.05);
    playTone(760, 0.1, 'triangle', 0.05, 0.1);
  } else {
    playTone(600, 0.1, 'triangle', 0.05);
    playTone(820, 0.14, 'sine', 0.05, 0.06);
  }
}

function playShieldBreakSound() {
  playTone(260, 0.08, 'square', 0.05);
  playTone(180, 0.16, 'triangle', 0.05, 0.05);
}

function getPipeSpacing() {
  return PIPE.spacing * difficulty.spacingScale;
}

function isUiBlocking() {
  return menuOpen || difficultyOpen || musicOpen || themeOpen || skinOpen;
}

function syncShieldVisual() {
  birdElement.classList.toggle('shield-active', shieldCharges > 0);
  birdElement.classList.toggle('shield-phase', shieldPhaseActive);
  birdElement.classList.toggle('boost-active', false);
}

function updateScore() {
  scoreValue.textContent = String(score);
  scoreValue.classList.remove('score-pop');
  void scoreValue.offsetWidth;
  scoreValue.classList.add('score-pop');

  const plusOne = document.createElement('span');
  plusOne.className = 'score-float';
  plusOne.textContent = '+1';
  scoreboard.appendChild(plusOne);
  window.setTimeout(() => plusOne.remove(), 620);
}

function syncStatusBar() {
  const parts: string[] = [];
  if (jetTimer > 0) parts.push(`<span class="status-pill status-jet">喷射 ${jetTimer.toFixed(1)}s</span>`);
  if (boostTimer > 0) {
    const boostClass = boostTimer < 1 ? ' status-ending' : '';
    parts.push(`<span class="status-pill status-boost${boostClass}">变小 倒计时 ${boostTimer.toFixed(1)}s</span>`);
  }
  if (shieldCharges > 0) parts.push(`<span class="status-pill status-shield">免死 ${shieldCharges} 次</span>`);
  if (shieldPhaseActive) parts.push('<span class="status-pill status-shield status-phase">护盾穿透中</span>');
  statusBar.innerHTML = parts.join('');
}

function syncMusicLabel() {
  musicValue.textContent = `${musicSlider.value}%`;
}

function setMenuOpen(open: boolean) {
  menuOpen = open;
  menuModal.hidden = !open;
  menuModal.classList.toggle('visible', open);
}

function setDifficultyOpen(open: boolean) {
  difficultyOpen = open;
  difficultyModal.hidden = !open;
  difficultyModal.classList.toggle('visible', open);
}

function setMusicOpen(open: boolean) {
  musicOpen = open;
  musicModal.hidden = !open;
  musicModal.classList.toggle('visible', open);
}

function setThemeOpen(open: boolean) {
  themeOpen = open;
  themeModal.hidden = !open;
  themeModal.classList.toggle('visible', open);
}

function setSkinOpen(open: boolean) {
  skinOpen = open;
  skinModal.hidden = !open;
  skinModal.classList.toggle('visible', open);
  if (open) {
    skinPreviewIndex = SKINS.findIndex((skin) => skin.id === currentSkin);
    syncSkinPreview();
  }
}

function closeAllUi() {
  setMenuOpen(false);
  setDifficultyOpen(false);
  setMusicOpen(false);
  setThemeOpen(false);
  setSkinOpen(false);
}

function syncDifficultyLabels() {
  obstacleValue.textContent = `${obstacleSlider.value}%`;
  gravityValue.textContent = `${gravitySlider.value}%`;
  jumpValue.textContent = `${jumpSlider.value}%`;
  spacingValue.textContent = `${spacingSlider.value}%`;
}

function setTheme(theme: Theme) {
  currentTheme = theme;
  document.body.dataset.theme = theme;
  const meta = THEMES.find((item) => item.id === theme);
  if (meta) themeKicker.textContent = meta.name;
  themeButtons.forEach((button) => button.classList.toggle('active', button.dataset.themeOption === theme));
  music.switchTheme(theme);
}

function setSkin(skin: Skin) {
  currentSkin = skin;
  document.body.dataset.skin = skin;
}

function syncSkinPreview() {
  const meta = SKINS[skinPreviewIndex];
  skinPreviewBird.dataset.previewSkin = meta.id;
  skinName.textContent = meta.name;
  skinTitle.textContent = meta.title;
  skinDesc.textContent = meta.desc;
  applySkinButton.textContent = currentSkin === meta.id ? '当前已使用' : '使用这款皮肤';
  skinJumpButtons.forEach((button, index) => button.classList.toggle('active', index === skinPreviewIndex));
}

function realignPipes() {
  if (state === 'running') return;
  const spacing = getPipeSpacing();
  pipes.forEach((pipe, index) => {
    pipe.x = GAME_WIDTH + PIPE.spawnOffset + index * spacing;
  });
}

function applyDifficultyFromControls() {
  difficulty.obstacleTightness = Number(obstacleSlider.value) / 100;
  difficulty.gravityScale = 0.75 + (Number(gravitySlider.value) / 100) * 1.25;
  difficulty.jumpScale = 0.72 + (Number(jumpSlider.value) / 100) * 1.05;
  difficulty.spacingScale = 0.7 + (Number(spacingSlider.value) / 100) * 1.35;
  syncDifficultyLabels();
  realignPipes();
  syncWorld();
}

function applyMusicVolume() {
  music.setVolume(Number(musicSlider.value) / 100);
  syncMusicLabel();
}

function clearPowerups() {
  powerups.length = 0;
  powerupElements.forEach((element) => element.remove());
  powerupElements.clear();
}

function spawnPowerup(pipeX: number) {
  if (Math.random() > 0.45) return;
  const types: PowerupType[] = ['jet', 'boost', 'shield'];
  const type = types[Math.floor(Math.random() * types.length)];
  const meta = POWERUP_META[type];
  const powerup: Powerup = {
    id: nextPowerupId,
    type,
    size: meta.size,
    x: pipeX - 96,
    y: clamp(120 + Math.random() * (floorY - 220), 90, floorY - 140),
    active: true
  };

  nextPowerupId += 1;
  powerups.push(powerup);

  const element = document.createElement('div');
  element.className = `powerup powerup-${type}`;
  element.innerHTML = meta.svg;
  powerupLayer.appendChild(element);
  powerupElements.set(powerup.id, element);
}

function resetGame() {
  state = 'ready';
  score = 0;
  lastTime = 0;
  worldOffset = 0;
  groundOffset = 0;
  jetTimer = 0;
  boostTimer = 0;
  shieldCharges = 0;
  shieldPhaseActive = false;
  shieldPassPipe = null;
  shakeTimer = 0;
  bird.y = GAME_HEIGHT * 0.42;
  bird.velocityY = 0;
  bird.rotation = 0;
  bird.dashOffset = 0;
  bird.scale = 1;
  pipes.length = 0;
  clearPowerups();

  const spacing = getPipeSpacing();
  for (let index = 0; index < WORLD.pipeCount; index += 1) {
    const pipe: PipePair = {
      x: GAME_WIDTH + PIPE.spawnOffset + index * spacing,
      gapTop: randomGapTop(floorY, difficulty),
      passed: false
    };
    pipes.push(pipe);
    spawnPowerup(pipe.x);
  }

  updateScore();
  syncStatusBar();
  syncShieldVisual();
  syncWorld();
  setOverlay('点击开始', '让小鸟继续飞', '点击、轻触或按空格键起飞，穿过管道就能得分。', true);
}

function flap() {
  if (isUiBlocking() || launchScreen.classList.contains('visible')) return;
  if (state === 'gameover') {
    resetGame();
    return;
  }
  if (state === 'ready') {
    state = 'running';
    setOverlay('', '', '', false);
  }
  bird.velocityY = -BIRD.jumpForce * difficulty.jumpScale;
  bird.rotation = BIRD.flapRotation;
  birdElement.classList.remove('hit');
}

function startFromLaunch() {
  launchScreen.classList.remove('visible');
  music.ensurePlayback(currentTheme);
  resetGame();
}

function consumeShieldForPipeCollision() {
  if (shieldCharges > 0) {
    shieldCharges -= 1;
    birdElement.classList.add('shield-hit');
    window.setTimeout(() => birdElement.classList.remove('shield-hit'), 220);
    playShieldBreakSound();
    syncStatusBar();
    syncShieldVisual();
    return;
  }
  triggerGameOver();
}

function triggerGameOver() {
  if (state === 'gameover') return;
  state = 'gameover';
  shakeTimer = 0.32;
  birdElement.classList.add('hit');
  setOverlay('本局结束', '再来一次', `最终得分：${score}。点击、轻触或按空格键重新开始。`, true);
}

function createPipePair() {
  const pair = document.createElement('div');
  pair.className = 'pipe-pair';
  pair.innerHTML = `
    <div class="pipe pipe-top"><span class="pipe-cap"></span></div>
    <div class="pipe pipe-bottom"><span class="pipe-cap"></span></div>
  `;
  pipeLayer.appendChild(pair);
  const top = pair.querySelector<HTMLElement>('.pipe-top');
  const bottom = pair.querySelector<HTMLElement>('.pipe-bottom');
  if (!top || !bottom) throw new Error('Pipe elements failed to initialize');
  return { pair, top, bottom };
}

function syncWorld() {
  birdElement.style.transform = `translate(${getBirdX(bird)}px, ${bird.y}px) rotate(${bird.rotation}deg) scale(${bird.scale})`;
  frame.classList.toggle('screen-shake', shakeTimer > 0);

  pipes.forEach((pipe, index) => {
    const topHeight = pipe.gapTop;
    const bottomY = pipe.gapTop + PIPE.gapSize;
    const bottomHeight = GAME_HEIGHT - bottomY;
    const elements = pipeElements[index];
    elements.pair.style.transform = `translateX(${pipe.x}px)`;
    elements.top.style.height = `${topHeight}px`;
    elements.bottom.style.height = `${bottomHeight}px`;
    elements.bottom.style.top = 'auto';
  });

  powerups.forEach((powerup) => {
    const element = powerupElements.get(powerup.id);
    if (!element) return;
    element.style.transform = `translate(${powerup.x}px, ${powerup.y}px)`;
    element.classList.toggle('hidden', !powerup.active);
  });

  frame.style.setProperty('--world-offset', `${worldOffset}px`);
  ground.style.setProperty('--ground-offset', `${groundOffset}px`);
}

function applyPowerup(type: PowerupType) {
  if (type === 'jet') {
    jetTimer = POWERUP_META.jet.duration ?? 1.1;
    bird.velocityY = Math.min(bird.velocityY, -180);
  }
  if (type === 'boost') {
    boostTimer = POWERUP_META.boost.duration ?? 2;
    bird.scale = 0.5;
  }
  if (type === 'shield') {
    shieldCharges = Math.min(1, shieldCharges + 1);
  }
  playPickupSound(type);
  syncStatusBar();
  syncShieldVisual();
}

function updateEffects(delta: number) {
  jetTimer = Math.max(0, jetTimer - delta);
  boostTimer = Math.max(0, boostTimer - delta);
  shakeTimer = Math.max(0, shakeTimer - delta);
  bird.scale += ((boostTimer > 0 ? 0.5 : 1) - bird.scale) * Math.min(1, delta * 14);

  const dashTarget = jetTimer > 0 ? 78 : 0;
  bird.dashOffset += (dashTarget - bird.dashOffset) * Math.min(1, delta * 9);
  syncStatusBar();
  syncShieldVisual();
}

function updateBird(delta: number) {
  if (state !== 'running' || isUiBlocking()) {
    bird.rotation = bird.rotation * Math.max(0, 1 - delta * 10);
    return;
  }
  if (updateBirdMotion(bird, delta, difficulty.gravityScale, floorY, jetTimer)) {
    triggerGameOver();
  }
}

function updatePowerups(delta: number) {
  if (state !== 'running' || isUiBlocking()) return;
  const speed = PIPE.speed;
  const birdBounds = getBirdBounds(bird);

  for (const powerup of powerups) {
    if (!powerup.active) continue;
    powerup.x -= speed * delta;
    const bounds: Bounds = {
      left: powerup.x,
      right: powerup.x + powerup.size,
      top: powerup.y,
      bottom: powerup.y + powerup.size
    };
    if (intersects(birdBounds, bounds)) {
      powerup.active = false;
      powerupElements.get(powerup.id)?.classList.add('collecting');
      window.setTimeout(() => powerupElements.get(powerup.id)?.classList.add('hidden'), 180);
      applyPowerup(powerup.type);
    }
  }
}

function updatePipes(delta: number) {
  if (state !== 'running' || isUiBlocking()) return;
  const speed = PIPE.speed;
  const birdBounds = getBirdBounds(bird);
  const spacing = getPipeSpacing();

  if (shieldPhaseActive && shieldPassPipe && shieldPassPipe.x + PIPE.width < birdBounds.left) {
    shieldPhaseActive = false;
    shieldPassPipe = null;
    syncStatusBar();
    syncShieldVisual();
  }

  pipes.forEach((pipe) => {
    pipe.x -= speed * delta;

    if (!pipe.passed && pipe.x + PIPE.width < getBirdX(bird)) {
      pipe.passed = true;
      score += 1;
      updateScore();
    }

    if (pipe.x + PIPE.width < -12) {
      const farthestX = Math.max(...pipes.map((item) => item.x));
      pipe.x = farthestX + spacing;
      pipe.gapTop = randomGapTop(floorY, difficulty);
      pipe.passed = false;
      spawnPowerup(pipe.x);
    }

    const topBounds: Bounds = { left: pipe.x, right: pipe.x + PIPE.width, top: 0, bottom: pipe.gapTop };
    const bottomBounds: Bounds = {
      left: pipe.x,
      right: pipe.x + PIPE.width,
      top: pipe.gapTop + PIPE.gapSize,
      bottom: floorY + 10
    };

    if (shieldPhaseActive) return;

    if (intersects(birdBounds, topBounds) || intersects(birdBounds, bottomBounds)) {
      if (shieldCharges > 0) {
        shieldPhaseActive = true;
        shieldPassPipe = pipe;
      }
      consumeShieldForPipeCollision();
    }
  });
}

function updateParallax(delta: number) {
  worldOffset = (worldOffset + WORLD.skylineSpeed * delta) % 720;
  groundOffset = (groundOffset + WORLD.floorSpeed * delta) % 48;
}

function tick(timestamp: number) {
  if (!lastTime) lastTime = timestamp;
  const delta = Math.min((timestamp - lastTime) / 1000, 0.032);
  lastTime = timestamp;

  updateEffects(delta);
  updateBird(delta);
  updatePipes(delta);
  updatePowerups(delta);
  updateParallax(delta);
  syncWorld();
  requestAnimationFrame(tick);
}

function handleInput(event: Event) {
  if (event instanceof KeyboardEvent && event.code === 'Escape') {
    closeAllUi();
    return;
  }
  if (launchScreen.classList.contains('visible') || isUiBlocking()) return;
  if (event instanceof KeyboardEvent && event.code !== 'Space') return;
  event.preventDefault();
  music.ensurePlayback(currentTheme);
  flap();
}

window.addEventListener('keydown', handleInput);
frame.addEventListener('pointerdown', (event) => {
  const target = event.target as HTMLElement;
  if (target.closest('.menu-wrap') || target.closest('.settings-panel')) return;
  if (!launchScreen.classList.contains('visible')) {
    music.ensurePlayback(currentTheme);
  }
  flap();
});

launchButton.addEventListener('click', startFromLaunch);
openMenuButton.addEventListener('click', () => {
  if (launchScreen.classList.contains('visible')) return;
  setMenuOpen(!menuOpen);
});

menuActions.forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.menuAction;
    if (action === 'continue') setMenuOpen(false);
    if (action === 'difficulty') {
      setMenuOpen(false);
      setDifficultyOpen(true);
    }
    if (action === 'music') {
      setMenuOpen(false);
      setMusicOpen(true);
    }
    if (action === 'theme') {
      setMenuOpen(false);
      setThemeOpen(true);
    }
    if (action === 'skin') {
      setMenuOpen(false);
      setSkinOpen(true);
    }
  });
});

closeMenuNodes.forEach((node) => node.addEventListener('click', () => setMenuOpen(false)));
closeDifficultyNodes.forEach((node) => node.addEventListener('click', () => setDifficultyOpen(false)));
closeMusicNodes.forEach((node) => node.addEventListener('click', () => setMusicOpen(false)));
closeThemeNodes.forEach((node) => node.addEventListener('click', () => setThemeOpen(false)));
closeSkinNodes.forEach((node) => node.addEventListener('click', () => setSkinOpen(false)));

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setTheme(button.dataset.themeOption as Theme);
    setThemeOpen(false);
  });
});

skinNavButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.skinNav === 'prev' ? -1 : 1;
    skinPreviewIndex = (skinPreviewIndex + direction + SKINS.length) % SKINS.length;
    syncSkinPreview();
  });
});

skinJumpButtons.forEach((button) => {
  button.addEventListener('click', () => {
    skinPreviewIndex = Number(button.dataset.skinJump);
    syncSkinPreview();
  });
});

applySkinButton.addEventListener('click', () => {
  setSkin(SKINS[skinPreviewIndex].id);
  syncSkinPreview();
  setSkinOpen(false);
});

obstacleSlider.addEventListener('input', applyDifficultyFromControls);
gravitySlider.addEventListener('input', applyDifficultyFromControls);
jumpSlider.addEventListener('input', applyDifficultyFromControls);
spacingSlider.addEventListener('input', applyDifficultyFromControls);
musicSlider.addEventListener('input', applyMusicVolume);

setTheme(currentTheme);
setSkin(currentSkin);
syncSkinPreview();
applyDifficultyFromControls();
applyMusicVolume();
resetGame();
requestAnimationFrame(tick);
