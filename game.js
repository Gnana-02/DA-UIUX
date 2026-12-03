const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d", { alpha: false });
const canvasWrap = document.querySelector(".canvas-wrap");
const scoreElement = document.querySelector("#score");
const rewardCountElement = document.querySelector("#reward-count");
const gamePanel = document.querySelector(".game-panel");
const healthMeter = document.querySelector("#health-meter");
const healthFill = document.querySelector("#health-fill");
const healthValueElement = document.querySelector("#health-value");
const livesCountElement = document.querySelector("#lives-count");
const coinCountElement = document.querySelector("#coin-count");
const levelThreeHudCards = [...document.querySelectorAll(".level-three-hud-card")];
const activePowerUpsElement = document.querySelector("#active-powerups");
const boostStatusElement = document.querySelector("#boost-status");
const boostTimeElement = document.querySelector("#boost-time");
const shieldStatusElement = document.querySelector("#shield-status");
const shieldTimeElement = document.querySelector("#shield-time");
const completionMeter = document.querySelector("#completion-meter");
const completionFill = document.querySelector("#completion-fill");
const completionValueElement = document.querySelector("#completion-value");
const bossHud = document.querySelector("#boss-hud");
const bossPhaseElement = document.querySelector("#boss-phase");
const bossInstructionElement = document.querySelector("#boss-instruction");
const bossHealthMeter = document.querySelector("#boss-health-meter");
const bossHealthFill = document.querySelector("#boss-health-fill");
const bossHealthValueElement = document.querySelector("#boss-health-value");
const timerElement = document.querySelector("#game-timer");
const levelElement = document.querySelector("#game-level");
const gameStatusCard = document.querySelector("#game-status-card");
const gameStatusElement = document.querySelector("#game-status");
const soundToggleButton = document.querySelector("#sound-toggle");
const soundLabel = document.querySelector("#sound-label");
const pauseButton = document.querySelector("#pause-button");
const restartButton = document.querySelector("#restart-button");
const pauseBanner = document.querySelector("#pause-banner");
const overlay = document.querySelector("#game-overlay");
const overlayKicker = document.querySelector("#overlay-kicker");
const overlayTitle = document.querySelector("#overlay-title");
const overlayCopy = document.querySelector("#overlay-copy");
const playButton = document.querySelector("#play-button");
const buttonLabel = document.querySelector("#button-label");
const gameOverStats = document.querySelector("#game-over-stats");
const achievementCard = document.querySelector("#achievement-card");
const finalScoreElement = document.querySelector("#final-score");
const finalLevelElement = document.querySelector("#final-level");
const finalCoinsElement = document.querySelector("#final-coins");
const finalRewardsElement = document.querySelector("#final-rewards");
const survivalObjective = document.querySelector("#objective-survival");
const survivalProgress = document.querySelector("#objective-survival-progress");
const scoreObjective = document.querySelector("#objective-score");
const scoreProgress = document.querySelector("#objective-score-progress");
const collectObjective = document.querySelector("#objective-collect");
const collectProgress = document.querySelector("#objective-collect-progress");
const touchControlButtons = [...document.querySelectorAll(".touch-key")];
const touchFireButton = document.querySelector("#touch-fire");

const width = canvas.width;
const height = canvas.height;
const backgroundCanvas = document.createElement("canvas");
backgroundCanvas.width = width;
backgroundCanvas.height = height;
const backgroundContext = backgroundCanvas.getContext("2d", { alpha: false });
const PLAYER_WIDTH = 68;
const PLAYER_HEIGHT = 88;
const PLAYER_HITBOX_WIDTH = 46;
const PLAYER_HITBOX_HEIGHT = 76;
const PLAYER_HITBOX_OFFSET_Y = -2;
const PLAYER_MAX_HEALTH = 3;
const PLAYER_MAX_LIVES = 3;
const BOSS_MAX_HEALTH = 16;
const BOSS_PLAYER_SHOT_COOLDOWN = 0.28;
const BOSS_WARNING_DURATION = 1.05;
const BOSS_EXPOSED_DURATION = 1.5;
const DAMAGE_COOLDOWN = 1.25;
const LEVEL_THREE_JUMP_GRAVITY = 1500;
const LEVEL_THREE_JUMP_DODGE_HEIGHT = 28;
const LEVEL_THREE_MAX_JUMP_HEIGHT = 150;
const LEVEL_THREE_BOOST_DURATION = 2.4;
const LEVEL_THREE_BOOST_COOLDOWN = 8;
const LEVEL_THREE_SHIELD_DURATION = 2.5;
const LEVEL_THREE_SHIELD_COOLDOWN = 10;
const LEVEL_SCORE_STEP = 250;
const MAX_GAME_LEVEL = 3;
const LEVEL_THREE_OBSTACLES = [
  { x: 255, y: 222, radius: 21, phase: 0.4 },
  { x: 486, y: 296, radius: 24, phase: 2.1 },
  { x: 390, y: 368, radius: 19, phase: 4.3 },
];
const LEVEL_THREE_MOVING_PLATFORMS = [
  { centerX: 360, y: 124, width: 138, height: 18, rangeX: 80, speed: 0.62, phase: 0 },
  { centerX: 205, y: 298, width: 108, height: 16, rangeX: 66, speed: 0.84, phase: 1.3 },
];
const LEVEL_THREE_DISAPPEARING_PLATFORMS = [
  { x: 162, y: 323, width: 112, height: 16, period: 6.8, warningDuration: 1.35, activeDuration: 2.3, phaseOffset: 0 },
  { x: 610, y: 333, width: 124, height: 18, period: 6.8, warningDuration: 1.35, activeDuration: 2.3, phaseOffset: 4.2 },
];
const LEVEL_THREE_ROTATING_BARRIERS = [
  { x: 622, y: 170, length: 132, thickness: 6, angle: -0.45, speed: 0.58 },
];
const LEVEL_THREE_GROUND_HAZARDS = [
  [{ x: 0, y: 432 }, { x: 48, y: 419 }, { x: 119, y: 426 }, { x: 157, y: 443 }, { x: 145, y: 500 }, { x: 0, y: 500 }],
  [{ x: 211, y: 443 }, { x: 244, y: 423 }, { x: 303, y: 431 }, { x: 334, y: 450 }, { x: 319, y: 500 }, { x: 220, y: 500 }],
  [{ x: 502, y: 438 }, { x: 545, y: 420 }, { x: 596, y: 427 }, { x: 628, y: 444 }, { x: 616, y: 500 }, { x: 511, y: 500 }],
  [{ x: 693, y: 443 }, { x: 736, y: 425 }, { x: 790, y: 432 }, { x: 800, y: 438 }, { x: 800, y: 500 }, { x: 704, y: 500 }],
];
const OBJECTIVE_SURVIVAL_SECONDS = 30;
const OBJECTIVE_SCORE = 500;
const OBJECTIVE_COLLECTIBLES = 3;
const LEVEL_THREE_OBJECTIVE_REWARDS = 5;
const BOSS_ATTACK_PATTERNS = ["fan", "rain", "ring"];
const VICTORY_CELEBRATION_DURATION = 3.6;
const VICTORY_BURST_INTERVAL = 0.48;
const VICTORY_BURST_ANCHORS = [
  { x: 82, y: 82 },
  { x: 718, y: 92 },
  { x: 104, y: 356 },
  { x: 696, y: 352 },
];
const VICTORY_PARTICLE_COLORS = ["#ffd166", "#8de8f5", "#d8a2ff", "#9affdf"];
const BOSS_ATTACK_LABELS = {
  fan: "EMBER FAN VOLLEY",
  rain: "CINDER RAIN",
  ring: "ASHEN RING",
};
const MAX_PARTICLES = 96;
const MAX_SHOCKWAVES = 8;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ENEMY_SPEED_PER_LEVEL = 0.15;
const MAX_ENEMY_SPEED_MULTIPLIER = 2.5;
const BASE_ENEMY_SPAWN_INTERVAL = 3.1;
const MIN_ENEMY_SPAWN_INTERVAL = 1.5;
const MAX_ENEMIES = 5;
const MAX_COLLECTIBLES = 7;
const COLLECTIBLE_TYPES = ["coin", "star", "bonus"];
const LEVEL_THREE_REWARD_SEQUENCE = ["rareCoin", "relic", "health", "boost", "shield"];
const COLLECTIBLE_CONFIGS = {
  coin: { value: 25, color: "#ffd166", glow: "rgba(255, 202, 92, 0.8)", width: 22, height: 22, sound: "coin" },
  star: { value: 50, color: "#8de8f5", glow: "rgba(99, 224, 245, 0.8)", width: 26, height: 26, sound: "collect" },
  bonus: { value: 100, color: "#d8a2ff", glow: "rgba(193, 124, 255, 0.85)", width: 22, height: 28, sound: "collect" },
  rareCoin: { value: 175, color: "#ffe38a", glow: "rgba(255, 203, 78, 0.95)", width: 36, height: 36, sound: "rare" },
  relic: { value: 250, color: "#e1a3ff", glow: "rgba(195, 115, 255, 0.95)", width: 30, height: 30, sound: "relic" },
  health: { value: 40, color: "#ff86a7", glow: "rgba(255, 101, 151, 0.9)", width: 26, height: 26, sound: "health" },
  boost: { value: 60, color: "#83e7ff", glow: "rgba(91, 214, 255, 0.9)", width: 26, height: 30, sound: "powerup" },
  shield: { value: 60, color: "#9affdf", glow: "rgba(106, 255, 210, 0.9)", width: 26, height: 30, sound: "powerup" },
};
const ENEMY_VARIANTS = [
  { body: "#e96b91", light: "#ffd1df", glow: "rgba(255, 91, 143, 0.72)", cockpit: "#29233f" },
  { body: "#43c9cf", light: "#bafff4", glow: "rgba(63, 225, 219, 0.68)", cockpit: "#173849" },
  { body: "#9275e8", light: "#e0d2ff", glow: "rgba(163, 123, 255, 0.7)", cockpit: "#282447" },
];
const LEVEL_THREE_ENEMY_BEHAVIORS = [
  { detectionRange: 230, patrolSpeed: 92, chaseSpeed: 150, patrolFrequency: 0.9 },
  {
    detectionRange: 260,
    patrolSpeed: 84,
    attackSpeed: 195,
    patrolFrequency: 1.1,
    attackDuration: 0.72,
    attackCooldown: 2.1,
  },
  {
    detectionRange: 310,
    patrolSpeed: 108,
    attackSpeed: 265,
    patrolFrequency: 0.85,
    attackDuration: 0.5,
    attackCooldown: 2.7,
  },
];
const ENEMY_COLLISION_POLYGONS = [
  [[0, -31], [9, -11], [35, 3], [11, 6], [5, 23], [-5, 23], [-11, 6], [-35, 3], [-9, -11]],
  [
    [-33, 6], [-31, 0], [-26, -5], [-18, -7], [-18, -4], [-15, -9], [-10, -13],
    [-5, -16], [0, -17], [5, -16], [10, -13], [15, -9], [18, -4], [24, -3],
    [29, 0], [33, 6], [32, 11], [27, 15], [19, 18], [-19, 18], [-27, 15], [-32, 11],
  ],
  [[0, -31], [13, -15], [33, -7], [21, 3], [17, 22], [0, 14], [-17, 22], [-21, 3], [-33, -7], [-13, -15]],
];
const keys = new Set();
const keyboardKeys = new Set();
const activeTouchInputs = new Map();
const stars = Array.from({ length: 95 }, () => ({
  x: Math.random() * width,
  y: Math.random() * 315,
  radius: Math.random() * 1.5 + 0.35,
  alpha: Math.random() * 0.65 + 0.15,
}));
const horizonStructures = [
  { x: 34, width: 30, height: 48 },
  { x: 93, width: 17, height: 72 },
  { x: 153, width: 38, height: 39 },
  { x: 252, width: 24, height: 62 },
  { x: 332, width: 39, height: 44 },
  { x: 476, width: 25, height: 60 },
  { x: 544, width: 40, height: 37 },
  { x: 636, width: 20, height: 75 },
  { x: 704, width: 36, height: 47 },
  { x: 762, width: 21, height: 63 },
];

const player = {
  x: width * 0.76,
  y: height - 55,
  speed: 370,
  animationState: "idle",
  jumpHeight: 0,
  jumpVelocity: 0,
  jumpsUsed: 0,
  boostTime: 0,
  boostCooldown: 0,
  shieldTime: 0,
  shieldCooldown: 0,
};
const playerAnimations = {
  idle: [createPlayerSprite()],
  walking: Array.from({ length: 8 }, (_, index) =>
    createPlayerSprite(Math.sin((index / 8) * Math.PI * 2) * 0.32),
  ),
  running: Array.from({ length: 8 }, (_, index) =>
    createPlayerSprite(Math.sin((index / 8) * Math.PI * 2) * 0.58),
  ),
};
const enemySprites = ENEMY_VARIANTS.map((_, index) => createEnemySprite(index));

let asteroids = [];
let enemies = [];
let collectibles = [];
let playerProjectiles = [];
let bossProjectiles = [];
let playerShotCooldown = 0;
const boss = {
  active: false,
  defeated: false,
  x: width / 2,
  y: -90,
  width: 146,
  height: 118,
  health: BOSS_MAX_HEALTH,
  mode: "inactive",
  modeTime: 0,
  pattern: "fan",
  attackIndex: 0,
  targetAngle: 0,
  targetLanes: [],
  hitFlash: 0,
};
const particles = [];
const shockwaves = [];
let score = 0;
let collectibleScore = 0;
let rewardsCollected = 0;
let coinsCollected = 0;
let levelThreeRewardsCollected = 0;
let levelThreeRewardQueue = [];
let health = PLAYER_MAX_HEALTH;
let lives = PLAYER_MAX_LIVES;
let currentLevel = 1;
let elapsed = 0;
let animationTime = 0;
let victoryAnimationTime = 0;
let victoryBurstTimer = 0;
let victoryBurstIndex = 0;
let levelThreeStartTime = 0;
let invulnerabilityTime = 0;
let damageStateTime = 0;
let pausedFromDamaged = false;
let audioContext = null;
let masterGain = null;
let musicTimer = null;
let musicStep = 0;
let isMuted = false;
let spawnTimer = 0;
let enemySpawnTimer = 0;
let collectibleSpawnTimer = 0;
let lastFrame = performance.now();
let gameState = "ready";
let screenEffectFrame = null;
let gameFrameId = null;

function drawBackground() {
  const context = backgroundContext;
  if (currentLevel >= 3) {
    drawLevelThreeBackground(context);
    return;
  }

  const sky = context.createLinearGradient(0, 0, 0, 410);
  sky.addColorStop(0, "#10142d");
  sky.addColorStop(0.58, "#292650");
  sky.addColorStop(1, "#75486b");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const horizonGlow = context.createRadialGradient(400, 355, 10, 400, 355, 370);
  horizonGlow.addColorStop(0, "rgba(255, 164, 174, 0.24)");
  horizonGlow.addColorStop(1, "rgba(255, 164, 174, 0)");
  context.fillStyle = horizonGlow;
  context.fillRect(0, 110, width, 310);

  context.save();
  context.globalAlpha = 0.12;
  context.fillStyle = "#b9a7ff";
  context.beginPath();
  context.moveTo(0, 174);
  context.bezierCurveTo(170, 125, 210, 218, 384, 176);
  context.bezierCurveTo(550, 132, 633, 123, 800, 171);
  context.lineTo(800, 207);
  context.bezierCurveTo(612, 175, 530, 190, 380, 215);
  context.bezierCurveTo(195, 247, 126, 181, 0, 219);
  context.closePath();
  context.fill();
  context.restore();

  const moonGlow = context.createRadialGradient(650, 104, 22, 650, 104, 100);
  moonGlow.addColorStop(0, "rgba(190, 210, 255, 0.22)");
  moonGlow.addColorStop(1, "rgba(190, 210, 255, 0)");
  context.fillStyle = moonGlow;
  context.fillRect(545, 0, 210, 210);

  context.save();
  context.shadowColor = "rgba(200, 215, 255, 0.5)";
  context.shadowBlur = 28;
  context.fillStyle = "#d9dcf5";
  context.beginPath();
  context.arc(650, 104, 31, 0, Math.PI * 2);
  context.fill();
  context.restore();
  context.fillStyle = "rgba(117, 128, 180, 0.2)";
  context.beginPath();
  context.arc(640, 94, 7, 0, Math.PI * 2);
  context.arc(661, 112, 5, 0, Math.PI * 2);
  context.arc(648, 121, 3, 0, Math.PI * 2);
  context.fill();

  stars.forEach((star) => {
    context.globalAlpha = star.alpha;
    context.fillStyle = "#d9ddff";
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;

  context.fillStyle = "#252544";
  context.beginPath();
  context.moveTo(0, 342);
  context.lineTo(72, 299);
  context.lineTo(141, 334);
  context.lineTo(238, 284);
  context.lineTo(319, 335);
  context.lineTo(419, 292);
  context.lineTo(510, 331);
  context.lineTo(596, 276);
  context.lineTo(689, 327);
  context.lineTo(755, 294);
  context.lineTo(800, 318);
  context.lineTo(800, 403);
  context.lineTo(0, 403);
  context.closePath();
  context.fill();

  context.fillStyle = "#1a1d3b";
  context.beginPath();
  context.moveTo(0, 366);
  context.lineTo(89, 332);
  context.lineTo(176, 359);
  context.lineTo(274, 318);
  context.lineTo(357, 364);
  context.lineTo(449, 331);
  context.lineTo(541, 367);
  context.lineTo(650, 322);
  context.lineTo(744, 360);
  context.lineTo(800, 338);
  context.lineTo(800, 408);
  context.lineTo(0, 408);
  context.closePath();
  context.fill();

  horizonStructures.forEach((structure) => {
    const base = 390 + (structure.x % 17);
    const top = base - structure.height;
    context.fillStyle = "#151a35";
    context.fillRect(structure.x, top, structure.width, structure.height);
    context.fillStyle = "rgba(117, 226, 238, 0.62)";
    for (let windowY = top + 9; windowY < base - 5; windowY += 13) {
      context.fillRect(structure.x + 5, windowY, 2, 4);
      if (structure.width > 27) {
        context.fillRect(structure.x + structure.width - 8, windowY + 3, 2, 4);
      }
    }
    context.fillStyle = "rgba(255, 150, 195, 0.8)";
    context.fillRect(structure.x + structure.width / 2 - 1, top - 4, 2, 4);
  });

  const ground = context.createLinearGradient(0, 385, 0, height);
  ground.addColorStop(0, "#23203f");
  ground.addColorStop(0.16, "#171b35");
  ground.addColorStop(1, "#0b1022");
  context.fillStyle = ground;
  context.fillRect(0, 386, width, height - 386);

  const groundGlow = context.createRadialGradient(400, 390, 4, 400, 390, 440);
  groundGlow.addColorStop(0, "rgba(113, 205, 223, 0.23)");
  groundGlow.addColorStop(1, "rgba(113, 205, 223, 0)");
  context.fillStyle = groundGlow;
  context.fillRect(0, 386, width, height - 386);

  context.strokeStyle = "rgba(143, 207, 228, 0.18)";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(0, 387);
  context.quadraticCurveTo(400, 374, 800, 387);
  context.stroke();

  context.save();
  context.beginPath();
  context.rect(0, 389, width, height - 389);
  context.clip();
  context.strokeStyle = "rgba(139, 173, 224, 0.13)";
  for (let x = -800; x <= 1600; x += 100) {
    context.beginPath();
    context.moveTo(400, 386);
    context.lineTo(x, height);
    context.stroke();
  }

  for (let y = 408; y < height; y += 25) {
    const progress = (y - 386) / (height - 386);
    const halfWidth = progress * 520;
    context.beginPath();
    context.moveTo(400 - halfWidth, y);
    context.lineTo(400 + halfWidth, y);
    context.stroke();
  }
  context.restore();

  context.save();
  context.shadowColor = "#74dbe2";
  context.shadowBlur = 12;
  context.fillStyle = "#74dbe2";
  [42, 116, 209, 587, 683, 756].forEach((x, index) => {
    const y = 397 + (index % 2) * 3;
    context.beginPath();
    context.ellipse(x, y, 2.5, 1.5, 0, 0, Math.PI * 2);
    context.fill();
  });
  context.restore();
}

function drawLevelThreeBackground(context) {
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#170f25");
  sky.addColorStop(0.48, "#492735");
  sky.addColorStop(1, "#211922");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const horizonGlow = context.createRadialGradient(400, 340, 12, 400, 340, 430);
  horizonGlow.addColorStop(0, "rgba(255, 119, 72, 0.24)");
  horizonGlow.addColorStop(1, "rgba(255, 119, 72, 0)");
  context.fillStyle = horizonGlow;
  context.fillRect(0, 70, width, 390);

  context.save();
  context.globalAlpha = 0.18;
  context.fillStyle = "#f07859";
  context.beginPath();
  context.moveTo(0, 143);
  context.bezierCurveTo(170, 119, 238, 164, 395, 140);
  context.bezierCurveTo(558, 115, 675, 134, 800, 82);
  context.lineTo(800, 111);
  context.bezierCurveTo(658, 161, 552, 143, 397, 176);
  context.bezierCurveTo(228, 209, 152, 160, 0, 186);
  context.closePath();
  context.fill();
  context.restore();

  context.save();
  context.shadowColor = "#ff7548";
  context.shadowBlur = 34;
  const sun = context.createRadialGradient(638, 91, 3, 650, 104, 45);
  sun.addColorStop(0, "#fff0bc");
  sun.addColorStop(0.34, "#ffb15e");
  sun.addColorStop(1, "#cc4f4b");
  context.fillStyle = sun;
  context.beginPath();
  context.arc(650, 104, 35, 0, Math.PI * 2);
  context.fill();
  context.restore();

  stars.forEach((star) => {
    context.globalAlpha = star.alpha;
    context.fillStyle = "#ffd7a0";
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;

  context.fillStyle = "#271724";
  context.beginPath();
  context.moveTo(0, 336);
  context.lineTo(72, 310);
  context.lineTo(146, 324);
  context.lineTo(231, 277);
  context.lineTo(320, 319);
  context.lineTo(407, 291);
  context.lineTo(501, 326);
  context.lineTo(603, 263);
  context.lineTo(696, 315);
  context.lineTo(766, 288);
  context.lineTo(800, 303);
  context.lineTo(800, 408);
  context.lineTo(0, 408);
  context.closePath();
  context.fill();

  context.fillStyle = "#351e2a";
  context.beginPath();
  context.moveTo(0, 363);
  context.lineTo(83, 339);
  context.lineTo(171, 357);
  context.lineTo(263, 321);
  context.lineTo(350, 363);
  context.lineTo(448, 331);
  context.lineTo(547, 367);
  context.lineTo(645, 323);
  context.lineTo(735, 361);
  context.lineTo(800, 338);
  context.lineTo(800, 416);
  context.lineTo(0, 416);
  context.closePath();
  context.fill();

  const stalactites = [
    [42, 63, 24], [132, 82, 31], [246, 59, 20], [355, 93, 34],
    [470, 68, 26], [565, 84, 37], [738, 58, 25], [789, 92, 32],
  ];
  context.fillStyle = "#1c1422";
  stalactites.forEach(([x, y, tip]) => {
    context.beginPath();
    context.moveTo(x - 18, 0);
    context.lineTo(x + 16, 0);
    context.lineTo(x + 8, y * 0.55);
    context.lineTo(x + 2, y);
    context.lineTo(x - 5, tip);
    context.lineTo(x - 10, y * 0.62);
    context.closePath();
    context.fill();
    context.strokeStyle = "rgba(255, 132, 77, 0.28)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x - 5, tip);
    context.lineTo(x - 3, y * 0.72);
    context.stroke();
  });

  const drawCrystal = (x, baseY, crystalHeight, color) => {
    context.save();
    context.shadowColor = color;
    context.shadowBlur = 13;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, baseY - crystalHeight);
    context.lineTo(x + 12, baseY - crystalHeight * 0.58);
    context.lineTo(x + 19, baseY);
    context.lineTo(x - 15, baseY);
    context.lineTo(x - 9, baseY - crystalHeight * 0.62);
    context.closePath();
    context.fill();
    context.strokeStyle = "rgba(255, 189, 121, 0.68)";
    context.lineWidth = 1;
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = "rgba(255, 197, 125, 0.48)";
    context.beginPath();
    context.moveTo(x, baseY - crystalHeight);
    context.lineTo(x + 1, baseY - crystalHeight * 0.18);
    context.lineTo(x - 9, baseY - crystalHeight * 0.62);
    context.closePath();
    context.fill();
    context.restore();
  };
  [
    [35, 389, 82, "#a6483c"],
    [76, 388, 52, "#f07848"],
    [736, 384, 95, "#a6483c"],
    [777, 391, 58, "#f07848"],
    [194, 395, 32, "#793c3b"],
    [613, 395, 40, "#793c3b"],
  ].forEach(([x, baseY, crystalHeight, color]) => drawCrystal(x, baseY, crystalHeight, color));

  const drawPlatform = (x, y, platformWidth, platformHeight) => {
    context.save();
    context.shadowColor = "rgba(255, 104, 62, 0.62)";
    context.shadowBlur = 12;
    const stone = context.createLinearGradient(x, y, x, y + platformHeight);
    stone.addColorStop(0, "#56343b");
    stone.addColorStop(1, "#241923");
    context.fillStyle = stone;
    context.beginPath();
    context.moveTo(x, y + 5);
    context.lineTo(x + 10, y);
    context.lineTo(x + platformWidth - 10, y);
    context.lineTo(x + platformWidth, y + 5);
    context.lineTo(x + platformWidth - 9, y + platformHeight - 4);
    context.lineTo(x + platformWidth * 0.72, y + platformHeight);
    context.lineTo(x + 12, y + platformHeight - 2);
    context.closePath();
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = "#ff9b60";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + 7, y + 3);
    context.lineTo(x + platformWidth - 8, y + 3);
    context.stroke();
    context.fillStyle = "rgba(255, 196, 126, 0.76)";
    for (let studX = x + 17; studX < x + platformWidth - 12; studX += 27) {
      context.fillRect(studX, y + 8, 3, 2);
    }
    context.strokeStyle = "rgba(255, 146, 95, 0.3)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x + platformWidth * 0.32, y + 10);
    context.lineTo(x + platformWidth * 0.28, y + platformHeight - 4);
    context.moveTo(x + platformWidth * 0.68, y + 10);
    context.lineTo(x + platformWidth * 0.73, y + platformHeight - 4);
    context.stroke();
    context.restore();
  };
  drawPlatform(55, 267, 137, 25);
  drawPlatform(540, 226, 174, 27);
  drawPlatform(298, 333, 154, 23);
  drawPlatform(315, 184, 132, 21);

  const terrain = context.createLinearGradient(0, 377, 0, height);
  terrain.addColorStop(0, "#532c32");
  terrain.addColorStop(0.22, "#321e2a");
  terrain.addColorStop(1, "#17141f");
  context.fillStyle = terrain;
  context.beginPath();
  context.moveTo(0, 390);
  context.lineTo(83, 378);
  context.lineTo(157, 394);
  context.lineTo(242, 381);
  context.lineTo(325, 401);
  context.lineTo(408, 383);
  context.lineTo(501, 398);
  context.lineTo(589, 378);
  context.lineTo(683, 397);
  context.lineTo(758, 380);
  context.lineTo(800, 391);
  context.lineTo(800, height);
  context.lineTo(0, height);
  context.closePath();
  context.fill();

  context.save();
  context.strokeStyle = "rgba(255, 134, 75, 0.76)";
  context.shadowColor = "#ff613f";
  context.shadowBlur = 12;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(0, 390);
  context.lineTo(83, 378);
  context.lineTo(157, 394);
  context.lineTo(242, 381);
  context.lineTo(325, 401);
  context.lineTo(408, 383);
  context.lineTo(501, 398);
  context.lineTo(589, 378);
  context.lineTo(683, 397);
  context.lineTo(758, 380);
  context.lineTo(800, 391);
  context.stroke();
  context.restore();

  context.save();
  context.lineCap = "round";
  context.strokeStyle = "rgba(255, 87, 47, 0.76)";
  context.shadowColor = "#ff633f";
  context.shadowBlur = 12;
  context.lineWidth = 9;
  context.beginPath();
  context.moveTo(126, 500);
  context.bezierCurveTo(176, 464, 152, 441, 225, 407);
  context.moveTo(518, 500);
  context.bezierCurveTo(479, 461, 541, 444, 507, 398);
  context.moveTo(708, 500);
  context.bezierCurveTo(673, 462, 715, 432, 685, 397);
  context.stroke();
  context.strokeStyle = "rgba(255, 210, 132, 0.92)";
  context.shadowBlur = 4;
  context.lineWidth = 2;
  context.stroke();
  context.restore();

  context.save();
  context.strokeStyle = "rgba(13, 12, 20, 0.86)";
  context.lineWidth = 5;
  [[226, 432, 198, 459], [400, 418, 372, 448], [600, 427, 628, 455]].forEach(
    ([startX, startY, endX, endY]) => {
      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(endX, endY);
      context.lineTo(endX - 9, endY + 13);
      context.stroke();
    },
  );
  context.restore();

  context.save();
  context.strokeStyle = "rgba(255, 111, 63, 0.72)";
  context.lineWidth = 3;
  context.shadowColor = "#ff633f";
  context.shadowBlur = 10;
  [[123, 387, 123, 421], [516, 390, 516, 431], [687, 390, 687, 424]].forEach(
    ([startX, startY, endX, endY]) => {
      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(endX, endY);
      context.stroke();
    },
  );
  context.restore();

  context.save();
  context.shadowColor = "#ff9b5b";
  context.shadowBlur = 9;
  context.fillStyle = "#ffd28a";
  [[42, 390], [216, 394], [587, 386], [755, 391]].forEach(([x, y]) => {
    context.beginPath();
    context.ellipse(x, y, 3, 2, 0, 0, Math.PI * 2);
    context.fill();
  });
  context.restore();

  context.save();
  context.fillStyle = "rgba(24, 14, 24, 0.78)";
  context.fillRect(19, 17, 154, 25);
  context.strokeStyle = "rgba(255, 151, 92, 0.52)";
  context.strokeRect(19.5, 17.5, 153, 24);
  context.fillStyle = "#ffd09a";
  context.font = "500 10px monospace";
  context.letterSpacing = "1px";
  context.fillText("SECTOR 03  /  EMBERFALL", 28, 33);
  context.restore();
}

function createPlayerSprite(stride = 0) {
  const sprite = document.createElement("canvas");
  sprite.width = 96;
  sprite.height = 126;
  const spriteContext = sprite.getContext("2d");
  const drawRoundRect = (x, y, rectWidth, rectHeight, radius, fill, stroke) => {
    spriteContext.beginPath();
    spriteContext.moveTo(x + radius, y);
    spriteContext.lineTo(x + rectWidth - radius, y);
    spriteContext.quadraticCurveTo(x + rectWidth, y, x + rectWidth, y + radius);
    spriteContext.lineTo(x + rectWidth, y + rectHeight - radius);
    spriteContext.quadraticCurveTo(x + rectWidth, y + rectHeight, x + rectWidth - radius, y + rectHeight);
    spriteContext.lineTo(x + radius, y + rectHeight);
    spriteContext.quadraticCurveTo(x, y + rectHeight, x, y + rectHeight - radius);
    spriteContext.lineTo(x, y + radius);
    spriteContext.quadraticCurveTo(x, y, x + radius, y);
    spriteContext.closePath();
    spriteContext.fillStyle = fill;
    spriteContext.fill();
    if (stroke) {
      spriteContext.strokeStyle = stroke;
      spriteContext.lineWidth = 2;
      spriteContext.stroke();
    }
  };

  const aura = spriteContext.createRadialGradient(48, 65, 8, 48, 65, 56);
  aura.addColorStop(0, "rgba(120, 223, 239, 0.18)");
  aura.addColorStop(1, "rgba(120, 223, 239, 0)");
  spriteContext.fillStyle = aura;
  spriteContext.fillRect(0, 0, sprite.width, sprite.height);

  spriteContext.fillStyle = "rgba(5, 9, 24, 0.48)";
  spriteContext.beginPath();
  spriteContext.ellipse(48, 115, 25, 5, 0, 0, Math.PI * 2);
  spriteContext.fill();

  drawRoundRect(14, 53, 18, 38, 7, "#554a86", "#b8a2f5");
  spriteContext.fillStyle = "#71dce7";
  spriteContext.fillRect(18, 61, 4, 17);
  spriteContext.fillStyle = "#ff9bbd";
  spriteContext.fillRect(24, 61, 4, 9);

  const drawLeg = (hipX, angle) => {
    spriteContext.save();
    spriteContext.translate(hipX, 82);
    spriteContext.rotate(angle);
    drawRoundRect(-8, 0, 16, 25, 7, "#c8c8ed", "#f0e9ff");
    drawRoundRect(-10, 19, 21, 12, 5, "#7564b2", "#d9caff");
    spriteContext.fillStyle = "#67dbe5";
    spriteContext.fillRect(-6, 26, 13, 2);
    spriteContext.restore();
  };
  drawLeg(37, stride);
  drawLeg(59, -stride);

  spriteContext.save();
  spriteContext.lineCap = "round";
  spriteContext.lineJoin = "round";
  const drawArm = (shoulderX, side, angle) => {
    spriteContext.save();
    spriteContext.translate(shoulderX, 57);
    spriteContext.rotate(angle);
    spriteContext.strokeStyle = "#d6d3f0";
    spriteContext.lineWidth = 13;
    spriteContext.beginPath();
    spriteContext.moveTo(0, 0);
    spriteContext.lineTo(side * 9, 18);
    spriteContext.lineTo(side * 5, 27);
    spriteContext.stroke();
    spriteContext.strokeStyle = "#8c7bd0";
    spriteContext.lineWidth = 4;
    spriteContext.beginPath();
    spriteContext.moveTo(side * 8, 19);
    spriteContext.lineTo(side * 2, 22);
    spriteContext.stroke();
    spriteContext.restore();
  };
  drawArm(31, -1, -stride * 0.8);
  drawArm(65, 1, stride * 0.8);
  spriteContext.restore();

  const suit = spriteContext.createLinearGradient(30, 48, 67, 91);
  suit.addColorStop(0, "#eeeaff");
  suit.addColorStop(1, "#aaa9dc");
  drawRoundRect(29, 47, 38, 43, 13, suit, "#f7f1ff");

  drawRoundRect(39, 61, 18, 18, 5, "#37385f", "#83e5ed");
  spriteContext.save();
  spriteContext.shadowColor = "#62e2ef";
  spriteContext.shadowBlur = 9;
  spriteContext.fillStyle = "#7de8ee";
  spriteContext.beginPath();
  spriteContext.arc(48, 70, 4, 0, Math.PI * 2);
  spriteContext.fill();
  spriteContext.restore();
  spriteContext.fillStyle = "#7b6ac1";
  spriteContext.beginPath();
  spriteContext.arc(34, 56, 3, 0, Math.PI * 2);
  spriteContext.arc(62, 56, 3, 0, Math.PI * 2);
  spriteContext.fill();

  spriteContext.strokeStyle = "#eeeaff";
  spriteContext.lineWidth = 4;
  spriteContext.beginPath();
  spriteContext.moveTo(48, 13);
  spriteContext.lineTo(48, 5);
  spriteContext.stroke();
  spriteContext.fillStyle = "#ff9abb";
  spriteContext.beginPath();
  spriteContext.arc(48, 5, 4, 0, Math.PI * 2);
  spriteContext.fill();

  const helmet = spriteContext.createLinearGradient(28, 16, 66, 52);
  helmet.addColorStop(0, "#fffaff");
  helmet.addColorStop(1, "#aaa6df");
  spriteContext.save();
  spriteContext.shadowColor = "rgba(170, 151, 255, 0.72)";
  spriteContext.shadowBlur = 14;
  spriteContext.fillStyle = helmet;
  spriteContext.beginPath();
  spriteContext.ellipse(48, 34, 24, 23, 0, 0, Math.PI * 2);
  spriteContext.fill();
  spriteContext.restore();
  spriteContext.strokeStyle = "#fffaff";
  spriteContext.lineWidth = 2;
  spriteContext.beginPath();
  spriteContext.ellipse(48, 34, 24, 23, 0, 0, Math.PI * 2);
  spriteContext.stroke();

  const visor = spriteContext.createLinearGradient(32, 23, 63, 46);
  visor.addColorStop(0, "#334d78");
  visor.addColorStop(0.52, "#202b50");
  visor.addColorStop(1, "#151b37");
  spriteContext.fillStyle = visor;
  spriteContext.beginPath();
  spriteContext.ellipse(48, 35, 18, 15, 0, 0, Math.PI * 2);
  spriteContext.fill();
  spriteContext.strokeStyle = "rgba(117, 230, 239, 0.78)";
  spriteContext.lineWidth = 1.5;
  spriteContext.stroke();

  spriteContext.save();
  spriteContext.globalAlpha = 0.82;
  spriteContext.strokeStyle = "#a3f4f1";
  spriteContext.lineWidth = 2;
  spriteContext.beginPath();
  spriteContext.quadraticCurveTo(41, 22, 35, 30);
  spriteContext.stroke();
  spriteContext.fillStyle = "#ffffff";
  spriteContext.beginPath();
  spriteContext.ellipse(57, 29, 2.2, 1.4, -0.5, 0, Math.PI * 2);
  spriteContext.fill();
  spriteContext.restore();

  return sprite;
}

function drawPlayer() {
  const frames = playerAnimations[player.animationState];
  const framesPerSecond = player.boostTime > 0 ? 22 : player.animationState === "running" ? 18 : 12;
  const frameIndex = Math.floor(animationTime * framesPerSecond) % frames.length;
  const bob = getPlayerBob();
  const spriteY = player.y - player.jumpHeight + bob;
  const jumpRatio = Math.min(player.jumpHeight / LEVEL_THREE_MAX_JUMP_HEIGHT, 1);

  if (player.shieldTime > 0) {
    const shieldPulse = 1 + Math.sin(animationTime * 8) * 0.025;
    context.save();
    context.translate(player.x, spriteY);
    context.scale(shieldPulse, shieldPulse);
    context.shadowColor = "#79f3ed";
    context.shadowBlur = 18;
    context.strokeStyle = "rgba(130, 245, 237, 0.82)";
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(0, 0, PLAYER_WIDTH * 0.68, PLAYER_HEIGHT * 0.61, 0, 0, Math.PI * 2);
    context.stroke();
    context.strokeStyle = "rgba(177, 255, 242, 0.38)";
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(0, 0, PLAYER_WIDTH * 0.75, PLAYER_HEIGHT * 0.68, 0, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }

  if (invulnerabilityTime > 0 && Math.floor(animationTime * 12) % 2 === 0) return;

  context.save();
  context.fillStyle = "rgba(5, 9, 24, 0.38)";
  context.globalAlpha = 1 - jumpRatio * 0.58;
  context.beginPath();
  context.ellipse(
    player.x,
    player.y + PLAYER_HEIGHT / 2 - 3,
    PLAYER_WIDTH * (0.38 - jumpRatio * 0.1),
    4 - jumpRatio,
    0,
    0,
    Math.PI * 2,
  );
  context.fill();
  context.globalAlpha = 1;

  if (player.boostTime > 0) {
    const flameLength = 14 + Math.sin(animationTime * 24) * 5;
    context.save();
    context.translate(player.x, spriteY + PLAYER_HEIGHT / 2 - 5);
    context.shadowColor = "#79ecff";
    context.shadowBlur = 12;
    const flame = context.createLinearGradient(0, 0, 0, flameLength);
    flame.addColorStop(0, "rgba(170, 252, 255, 0.9)");
    flame.addColorStop(1, "rgba(77, 168, 255, 0)");
    context.fillStyle = flame;
    context.beginPath();
    context.moveTo(-7, 0);
    context.quadraticCurveTo(-3, flameLength * 0.62, 0, flameLength);
    context.quadraticCurveTo(3, flameLength * 0.62, 7, 0);
    context.closePath();
    context.fill();
    context.restore();
  }

  context.translate(player.x, spriteY);
  if (player.jumpHeight > 0) {
    context.rotate(Math.sin(animationTime * 11) * 0.045 * jumpRatio);
  }
  context.drawImage(
    frames[frameIndex],
    -PLAYER_WIDTH / 2,
    -PLAYER_HEIGHT / 2,
PLAYER_WIDTH,
    PLAYER_HEIGHT,
  );
  context.restore();
}

function getPlayerBob() {
  if (player.animationState === "idle") return Math.sin(animationTime * 2.4) * 1.5;
  const framesPerSecond = player.animationState === "running" ? 14 : 9;
  return Math.sin(animationTime * framesPerSecond * 0.8) * (player.animationState === "running" ? 2 : 1);
}

function getPlayerBounds() {
  const bob = getPlayerBob();
  const centerY = player.y + PLAYER_HITBOX_OFFSET_Y + bob;
  return {
    left: player.x - PLAYER_HITBOX_WIDTH / 2,
    right: player.x + PLAYER_HITBOX_WIDTH / 2,
    top: centerY - PLAYER_HITBOX_HEIGHT / 2,
    bottom: centerY + PLAYER_HITBOX_HEIGHT / 2,
  };
}

function circleOverlapsRectangle(circle, rectangle) {
  const closestX = Math.max(rectangle.left, Math.min(circle.x, rectangle.right));
  const closestY = Math.max(rectangle.top, Math.min(circle.y, rectangle.bottom));
  const distanceX = circle.x - closestX;
  const distanceY = circle.y - closestY;
  return distanceX * distanceX + distanceY * distanceY < circle.radius * circle.radius;
}

function pointInPolygon(point, vertices) {
  let inside = false;
  for (let index = 0, previous = vertices.length - 1; index < vertices.length; previous = index, index += 1) {
    const currentVertex = vertices[index];
    const previousVertex = vertices[previous];
    const crossesRay = (currentVertex.y > point.y) !== (previousVertex.y > point.y);
    if (
      crossesRay &&
      point.x <
        ((previousVertex.x - currentVertex.x) * (point.y - currentVertex.y)) /
          (previousVertex.y - currentVertex.y) +
          currentVertex.x
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function segmentsIntersect(firstStart, firstEnd, secondStart, secondEnd) {
  const epsilon = 1e-9;
  const orientation = (first, second, third) =>
    (second.x - first.x) * (third.y - first.y) -
    (second.y - first.y) * (third.x - first.x);
  const onSegment = (first, point, second) =>
    point.x >= Math.min(first.x, second.x) - epsilon &&
    point.x <= Math.max(first.x, second.x) + epsilon &&
    point.y >= Math.min(first.y, second.y) - epsilon &&
    point.y <= Math.max(first.y, second.y) + epsilon;
  const firstOrientation = orientation(firstStart, firstEnd, secondStart);
  const secondOrientation = orientation(firstStart, firstEnd, secondEnd);
  const thirdOrientation = orientation(secondStart, secondEnd, firstStart);
  const fourthOrientation = orientation(secondStart, secondEnd, firstEnd);
  const firstSide = Math.abs(firstOrientation) <= epsilon ? 0 : Math.sign(firstOrientation);
  const secondSide = Math.abs(secondOrientation) <= epsilon ? 0 : Math.sign(secondOrientation);
  const thirdSide = Math.abs(thirdOrientation) <= epsilon ? 0 : Math.sign(thirdOrientation);
  const fourthSide = Math.abs(fourthOrientation) <= epsilon ? 0 : Math.sign(fourthOrientation);

  if (
    firstSide * secondSide < 0 &&
    thirdSide * fourthSide < 0
  ) {
    return true;
  }
  return (
    (firstSide === 0 && onSegment(firstStart, secondStart, firstEnd)) ||
    (secondSide === 0 && onSegment(firstStart, secondEnd, firstEnd)) ||
    (thirdSide === 0 && onSegment(secondStart, firstStart, secondEnd)) ||
    (fourthSide === 0 && onSegment(secondStart, firstEnd, secondEnd))
  );
}

function polygonOverlapsRectangle(vertices, rectangle) {
  const rectangleVertices = [
    { x: rectangle.left, y: rectangle.top },
    { x: rectangle.right, y: rectangle.top },
    { x: rectangle.right, y: rectangle.bottom },
    { x: rectangle.left, y: rectangle.bottom },
  ];
  if (
    vertices.some(
      (vertex) =>
        vertex.x >= rectangle.left &&
        vertex.x <= rectangle.right &&
        vertex.y >= rectangle.top &&
        vertex.y <= rectangle.bottom,
    ) ||
    rectangleVertices.some((vertex) => pointInPolygon(vertex, vertices))
  ) {
    return true;
  }

  for (let index = 0; index < vertices.length; index += 1) {
    const nextIndex = (index + 1) % vertices.length;
    for (let edge = 0; edge < rectangleVertices.length; edge += 1) {
      const nextEdge = (edge + 1) % rectangleVertices.length;
      if (
        segmentsIntersect(
          vertices[index],
          vertices[nextIndex],
          rectangleVertices[edge],
          rectangleVertices[nextEdge],
        )
      ) {
        return true;
      }
    }
  }
  return false;
}

function pointToSegmentDistanceSquared(point, start, end) {
  const segmentX = end.x - start.x;
  const segmentY = end.y - start.y;
  const segmentLengthSquared = segmentX * segmentX + segmentY * segmentY;
  const progress = segmentLengthSquared === 0
    ? 0
    : Math.max(
      0,
      Math.min(
        1,
        ((point.x - start.x) * segmentX + (point.y - start.y) * segmentY) /
          segmentLengthSquared,
      ),
    );
  const closestX = start.x + segmentX * progress;
  const closestY = start.y + segmentY * progress;
  const distanceX = point.x - closestX;
  const distanceY = point.y - closestY;
  return distanceX * distanceX + distanceY * distanceY;
}

function pointToRectangleDistanceSquared(point, rectangle) {
  const distanceX = Math.max(rectangle.left - point.x, 0, point.x - rectangle.right);
  const distanceY = Math.max(rectangle.top - point.y, 0, point.y - rectangle.bottom);
  return distanceX * distanceX + distanceY * distanceY;
}

function segmentOverlapsRectangle(start, end, radius, rectangle) {
  const corners = [
    { x: rectangle.left, y: rectangle.top },
    { x: rectangle.right, y: rectangle.top },
    { x: rectangle.right, y: rectangle.bottom },
    { x: rectangle.left, y: rectangle.bottom },
  ];
  if (
    pointToRectangleDistanceSquared(start, rectangle) === 0 ||
    pointToRectangleDistanceSquared(end, rectangle) === 0
  ) {
    return true;
  }

  for (let index = 0; index < corners.length; index += 1) {
    if (segmentsIntersect(start, end, corners[index], corners[(index + 1) % corners.length])) {
      return true;
    }
  }

  const minimumDistanceSquared = Math.min(
    pointToRectangleDistanceSquared(start, rectangle),
    pointToRectangleDistanceSquared(end, rectangle),
    ...corners.map((corner) => pointToSegmentDistanceSquared(corner, start, end)),
  );
  return minimumDistanceSquared <= radius * radius;
}

function getLevelThreeElapsed() {
  return Math.max(0, animationTime - levelThreeStartTime);
}

function getMovingPlatformX(platform, levelTime) {
  return platform.centerX + Math.sin(levelTime * platform.speed + platform.phase) * platform.rangeX;
}

function getHazardPlatformPolygon(centerX, platform) {
  const left = centerX - platform.width / 2;
  const right = centerX + platform.width / 2;
  return [
    { x: left + 8, y: platform.y },
    { x: right - 8, y: platform.y },
    { x: right, y: platform.y + 5 },
    { x: right - 7, y: platform.y + platform.height },
    { x: left + 7, y: platform.y + platform.height },
    { x: left, y: platform.y + 5 },
  ];
}

function getDisappearingPlatformState(platform, levelTime) {
  const phase = (levelTime + platform.phaseOffset) % platform.period;
  if (phase < platform.warningDuration) return "warning";
  if (phase < platform.warningDuration + platform.activeDuration) return "active";
  return "inactive";
}

function getEnemyTransform(enemy) {
  return {
    rotation: Math.sin(animationTime * 2.4 + enemy.phase) * 0.06,
    pulse: 0.96 + Math.sin(animationTime * 6 + enemy.phase) * 0.04,
  };
}

function getEnemyCollisionPolygon(enemy) {
  const { rotation, pulse } = getEnemyTransform(enemy);
  const cosine = Math.cos(rotation);
  const sine = Math.sin(rotation);
  return ENEMY_COLLISION_POLYGONS[enemy.type].map(([x, y]) => {
    const scaledX = (x * enemy.width * pulse) / 88;
    const scaledY = (y * enemy.height) / (72 * pulse);
    return {
      x: enemy.x + scaledX * cosine - scaledY * sine,
      y: enemy.y + scaledX * sine + scaledY * cosine,
    };
  });
}

function enemyOverlapsPlayer(enemy, playerBounds) {
  return polygonOverlapsRectangle(getEnemyCollisionPolygon(enemy), playerBounds);
}

function rectanglesOverlap(first, second) {
  return (
    first.left < second.right &&
    first.right > second.left &&
    first.top < second.bottom &&
    first.bottom > second.top
  );
}

function drawAsteroid(asteroid) {
  context.save();
  context.translate(asteroid.x, asteroid.y);
  context.rotate(asteroid.rotation);
  context.fillStyle = "#777b94";
  context.strokeStyle = "#afb2c8";
  context.lineWidth = 2;
  context.beginPath();
  for (let index = 0; index < asteroid.vertices.length; index += 1) {
    const vertex = asteroid.vertices[index];
    if (index === 0) context.moveTo(vertex.x, vertex.y);
    else context.lineTo(vertex.x, vertex.y);
  }
  context.closePath();
  context.fill();
  context.stroke();

  context.fillStyle = "rgba(35, 39, 58, 0.45)";
  context.beginPath();
  context.arc(-asteroid.radius * 0.25, -asteroid.radius * 0.12, asteroid.radius * 0.18, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawEnemy(enemy) {
  const { rotation, pulse } = getEnemyTransform(enemy);
  context.save();
  context.translate(enemy.x, enemy.y);
  context.rotate(rotation);
  context.scale(pulse, 1 / pulse);
  if (enemy.mode !== "patrolling") {
    context.save();
    context.shadowColor = "rgba(255, 157, 164, 0.78)";
    context.shadowBlur = 12;
    context.strokeStyle = "rgba(255, 196, 176, 0.78)";
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(0, 0, enemy.width * 0.62, enemy.height * 0.68, 0, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }
  context.drawImage(
    enemySprites[enemy.type],
    -enemy.width / 2,
    -enemy.height / 2,
    enemy.width,
    enemy.height,
  );
  context.restore();
}

function drawBossTelegraph() {
  if (!boss.active || boss.mode !== "telegraph") return;
  const pulse = 0.35 + (Math.sin(animationTime * 18) + 1) * 0.2;
  context.save();
  context.lineWidth = 2;
  context.setLineDash([7, 7]);
  context.strokeStyle = `rgba(255, 164, 92, ${pulse})`;
  if (boss.pattern === "fan") {
    const length = Math.hypot(width, height);
    context.beginPath();
    context.moveTo(boss.x, boss.y + 24);
    context.lineTo(
      boss.x + Math.cos(boss.targetAngle) * length,
      boss.y + 24 + Math.sin(boss.targetAngle) * length,
    );
    context.stroke();
  } else if (boss.pattern === "rain") {
    for (const laneX of boss.targetLanes) {
      context.fillStyle = `rgba(255, 104, 67, ${pulse * 0.18})`;
      context.fillRect(laneX - 18, 156, 36, height - 156);
      context.strokeRect(laneX - 18, 156, 36, height - 156);
    }
  } else {
    context.beginPath();
    context.arc(boss.x, boss.y + 8, 92, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);
    context.strokeStyle = "rgba(141, 245, 220, 0.85)";
    context.beginPath();
    context.moveTo(boss.x, boss.y + 8);
    context.lineTo(
      boss.x + Math.cos(boss.targetAngle) * 108,
      boss.y + 8 + Math.sin(boss.targetAngle) * 108,
    );
    context.stroke();
  }
  context.restore();
}

function drawBoss() {
  if (!boss.active) return;
  const hover = Math.sin(animationTime * 2.8) * 4;
  const shaking = boss.mode === "telegraph" ? Math.sin(animationTime * 36) * 2 : 0;
  const lunge = boss.mode === "attack" ? 7 : 0;
  const exposed = boss.mode === "exposed";
  const pulse = 1 + Math.sin(animationTime * 7) * 0.045;
  context.save();
  context.translate(boss.x + shaking, boss.y + hover + lunge);
  context.rotate(boss.mode === "attack" ? Math.sin(animationTime * 16) * 0.08 : 0);
  context.scale(pulse, 1 / pulse);
  context.shadowColor = boss.hitFlash > 0 ? "#fff5d6" : exposed ? "#83ffe0" : "#ff684c";
  context.shadowBlur = boss.hitFlash > 0 ? 30 : exposed ? 26 : 20;

  context.fillStyle = "#392139";
  context.strokeStyle = "#ff9460";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(-44, -30);
  context.lineTo(-92, -54);
  context.lineTo(-76, -10);
  context.lineTo(-94, 21);
  context.lineTo(-48, 13);
  context.closePath();
  context.fill();
  context.stroke();
  context.beginPath();
  context.moveTo(44, -30);
  context.lineTo(92, -54);
  context.lineTo(76, -10);
  context.lineTo(94, 21);
  context.lineTo(48, 13);
  context.closePath();
  context.fill();
  context.stroke();

  context.fillStyle = "#7b3540";
  context.beginPath();
  context.moveTo(-35, -39);
  context.lineTo(-21, -71);
  context.lineTo(-12, -43);
  context.lineTo(0, -55);
  context.lineTo(12, -43);
  context.lineTo(21, -71);
  context.lineTo(35, -39);
  context.lineTo(43, 13);
  context.lineTo(25, 45);
  context.lineTo(0, 58);
  context.lineTo(-25, 45);
  context.lineTo(-43, 13);
  context.closePath();
  context.fill();
  context.strokeStyle = "#ffc071";
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = "#ffb76b";
  context.beginPath();
  context.moveTo(-30, -36);
  context.lineTo(-47, -67);
  context.lineTo(-18, -50);
  context.closePath();
  context.fill();
  context.beginPath();
  context.moveTo(30, -36);
  context.lineTo(47, -67);
  context.lineTo(18, -50);
  context.closePath();
  context.fill();

  context.fillStyle = "#211a31";
  context.beginPath();
  context.ellipse(0, -11, 33, 25, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = exposed ? "#9dffe1" : "#e95e53";
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = exposed ? "#aaffdf" : "#ff7652";
  context.shadowColor = context.fillStyle;
  context.shadowBlur = exposed ? 28 : 14;
  context.beginPath();
  context.moveTo(0, -34);
  context.lineTo(22, -11);
  context.lineTo(0, 13);
  context.lineTo(-22, -11);
  context.closePath();
  context.fill();
  context.fillStyle = "#fff4ca";
  context.beginPath();
  context.arc(0, -11, exposed ? 5 : 3, 0, Math.PI * 2);
  context.fill();

  context.shadowBlur = 0;
  context.fillStyle = "#fff0bc";
  context.beginPath();
  context.ellipse(-20, -34, 5, 2.5, -0.18, 0, Math.PI * 2);
  context.ellipse(20, -34, 5, 2.5, 0.18, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawBossProjectiles() {
  for (const projectile of bossProjectiles) {
    context.save();
    context.shadowColor = projectile.color;
    context.shadowBlur = 14;
    context.fillStyle = projectile.color;
    context.beginPath();
    context.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(255, 241, 199, 0.9)";
    context.beginPath();
    context.arc(projectile.x - projectile.radius * 0.25, projectile.y - projectile.radius * 0.25, projectile.radius * 0.38, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

function drawPlayerProjectiles() {
  for (const projectile of playerProjectiles) {
    context.save();
    context.shadowColor = "#8fffea";
    context.shadowBlur = 12;
    context.strokeStyle = "#b9fff0";
    context.lineWidth = 4;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(projectile.x, projectile.y + 9);
    context.lineTo(projectile.x, projectile.y - 7);
    context.stroke();
    context.restore();
  }
}

function drawLevelThreeGroundHazards(levelTime) {
  LEVEL_THREE_GROUND_HAZARDS.forEach((vertices, poolIndex) => {
    const lava = context.createLinearGradient(0, 420, 0, height);
    lava.addColorStop(0, "rgba(255, 104, 57, 0.82)");
    lava.addColorStop(0.35, "rgba(186, 52, 48, 0.78)");
    lava.addColorStop(1, "rgba(78, 27, 45, 0.92)");
    context.save();
    context.shadowColor = "#ff593c";
    context.shadowBlur = 12;
    context.fillStyle = lava;
    context.beginPath();
    vertices.forEach((vertex, index) => {
      if (index === 0) context.moveTo(vertex.x, vertex.y);
      else context.lineTo(vertex.x, vertex.y);
    });
    context.closePath();
    context.fill();
    context.shadowBlur = 5;
    context.strokeStyle = "rgba(255, 193, 111, 0.82)";
    context.lineWidth = 2;
    context.beginPath();
    for (let index = 0; index < 4; index += 1) {
      const vertex = vertices[index];
      if (index === 0) context.moveTo(vertex.x, vertex.y);
      else context.lineTo(vertex.x, vertex.y);
    }
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = "rgba(255, 225, 146, 0.8)";
    const left = Math.min(...vertices.map((vertex) => vertex.x));
    const right = Math.max(...vertices.map((vertex) => vertex.x));
    for (let detail = 0; detail < 3; detail += 1) {
      const x = left + ((right - left) * (detail + 0.5)) / 3;
      const y = height - 19 - Math.abs(Math.sin(levelTime * 2.2 + poolIndex + detail)) * 6;
      context.beginPath();
      context.ellipse(x, y, 4 + (detail % 2), 1.5, 0, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  });
}

function drawLevelThreeHazardPlatform(centerX, platform, state, levelTime) {
  const pulse = state === "warning" ? 0.62 + (Math.sin(levelTime * 12) + 1) * 0.17 : 1;
  const alpha = state === "inactive" ? 0.18 : pulse;
  const edgeColor = state === "inactive"
    ? "rgba(182, 152, 167, 0.48)"
    : state === "warning"
      ? "#ffd382"
      : "#ff7650";
  context.save();
  context.globalAlpha = alpha;
  context.shadowColor = state === "inactive" ? "transparent" : edgeColor;
  context.shadowBlur = state === "inactive" ? 0 : 13;
  const stone = context.createLinearGradient(
    0,
    platform.y,
    0,
    platform.y + platform.height,
  );
  stone.addColorStop(0, state === "inactive" ? "#483641" : "#6b3538");
  stone.addColorStop(1, "#211923");
  context.fillStyle = stone;
  const vertices = getHazardPlatformPolygon(centerX, platform);
  context.beginPath();
  vertices.forEach((vertex, index) => {
    if (index === 0) context.moveTo(vertex.x, vertex.y);
    else context.lineTo(vertex.x, vertex.y);
  });
  context.closePath();
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = edgeColor;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(centerX - platform.width / 2 + 8, platform.y + 1);
  context.lineTo(centerX + platform.width / 2 - 8, platform.y + 1);
  context.stroke();
  if (state === "warning") {
    context.fillStyle = "#fff0bc";
    context.font = "bold 11px monospace";
    context.textAlign = "center";
    context.fillText("!", centerX, platform.y - 5);
  }
  context.restore();
}

function getRotatingBarrierSegment(barrier, levelTime) {
  const angle = barrier.angle + levelTime * barrier.speed;
  const halfLength = barrier.length / 2;
  const offsetX = Math.cos(angle) * halfLength;
  const offsetY = Math.sin(angle) * halfLength;
  return {
    start: { x: barrier.x - offsetX, y: barrier.y - offsetY },
    end: { x: barrier.x + offsetX, y: barrier.y + offsetY },
  };
}

function levelThreeHazardOverlapsPlayer(playerBounds) {
  const levelTime = getLevelThreeElapsed();
  for (const platform of LEVEL_THREE_MOVING_PLATFORMS) {
    const centerX = getMovingPlatformX(platform, levelTime);
    if (polygonOverlapsRectangle(getHazardPlatformPolygon(centerX, platform), playerBounds)) {
      return true;
    }
  }
  for (const platform of LEVEL_THREE_DISAPPEARING_PLATFORMS) {
    if (
      getDisappearingPlatformState(platform, levelTime) === "active" &&
      polygonOverlapsRectangle(getHazardPlatformPolygon(platform.x, platform), playerBounds)
    ) {
      return true;
    }
  }
  for (const barrier of LEVEL_THREE_ROTATING_BARRIERS) {
    const { start, end } = getRotatingBarrierSegment(barrier, levelTime);
    if (segmentOverlapsRectangle(start, end, barrier.thickness, playerBounds)) return true;
  }
  return LEVEL_THREE_GROUND_HAZARDS.some((hazard) =>
    polygonOverlapsRectangle(hazard, playerBounds),
  );
}

function drawLevelThreeHazards() {
  const levelTime = getLevelThreeElapsed();
  drawLevelThreeGroundHazards(levelTime);

  LEVEL_THREE_MOVING_PLATFORMS.forEach((platform) => {
    const x = getMovingPlatformX(platform, levelTime);
    context.save();
    context.globalAlpha = 0.3;
    context.setLineDash([3, 5]);
    context.strokeStyle = "rgba(255, 168, 97, 0.7)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(platform.centerX - platform.rangeX, platform.y + platform.height + 8);
    context.lineTo(platform.centerX + platform.rangeX, platform.y + platform.height + 8);
    context.stroke();
    context.restore();
    drawLevelThreeHazardPlatform(x, platform, "active", levelTime);
  });

  LEVEL_THREE_DISAPPEARING_PLATFORMS.forEach((platform) => {
    const state = getDisappearingPlatformState(platform, levelTime);
    drawLevelThreeHazardPlatform(platform.x, platform, state, levelTime);
  });

  LEVEL_THREE_ROTATING_BARRIERS.forEach((barrier) => {
    const { start, end } = getRotatingBarrierSegment(barrier, levelTime);
    context.save();
    context.lineCap = "round";
    context.shadowColor = "#ff6948";
    context.shadowBlur = 14;
    context.strokeStyle = "rgba(255, 113, 71, 0.75)";
    context.lineWidth = barrier.thickness * 2;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
    context.shadowBlur = 2;
    context.strokeStyle = "#ffe0a2";
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#ffb36b";
    context.beginPath();
    context.arc(barrier.x, barrier.y, barrier.thickness, 0, Math.PI * 2);
    context.fill();
    context.restore();
  });
}

function drawScene() {
  context.drawImage(backgroundCanvas, 0, 0);
  if (currentLevel >= 3) {
    drawLevelThreeHazards();
    for (const obstacle of LEVEL_THREE_OBSTACLES) drawLevelThreeObstacle(obstacle);
  }
  for (const asteroid of asteroids) drawAsteroid(asteroid);
  for (const enemy of enemies) drawEnemy(enemy);
  for (const collectible of collectibles) drawCollectible(collectible);
  drawBossTelegraph();
  drawBoss();
  drawBossProjectiles();
  drawPlayerProjectiles();
  drawEffects();
  if (currentLevel >= 3) drawLevelThreeAbilityHud();
  drawPlayer();
}

function getAbilityTimerLabel(activeTime, cooldown) {
  if (activeTime > 0) return `ON ${activeTime.toFixed(1)}s`;
  if (cooldown > 0) return `${cooldown.toFixed(1)}s`;
  return "READY";
}

function drawLevelThreeAbilityHud() {
  const x = 18;
  const y = height - 56;
  context.save();
  context.fillStyle = "rgba(7, 21, 33, 0.78)";
  context.fillRect(x, y, 300, 42);
  context.strokeStyle = "rgba(125, 235, 201, 0.48)";
  context.strokeRect(x + 0.5, y + 0.5, 299, 41);
  context.fillStyle = "#b8f5dd";
  context.font = "9px monospace";
  context.fillText("SPACE  JUMP       E  BOOST       Q  SHIELD", x + 10, y + 15);
  context.fillStyle = "#d9e8e4";
  context.font = "8px monospace";
  context.fillText(`JUMP ${2 - player.jumpsUsed}/2`, x + 10, y + 33);
  context.fillText(
    `BOOST ${getAbilityTimerLabel(player.boostTime, player.boostCooldown)}`,
    x + 105,
    y + 33,
  );
  context.fillText(
    `SHIELD ${getAbilityTimerLabel(player.shieldTime, player.shieldCooldown)}`,
    x + 202,
    y + 33,
  );
  context.restore();
}

function drawLevelThreeObstacle(obstacle) {
  const pulse = 0.96 + Math.sin(animationTime * 4 + obstacle.phase) * 0.04;
  context.save();
  context.translate(obstacle.x, obstacle.y);
  context.scale(pulse, pulse);
  context.shadowColor = "rgba(255, 116, 159, 0.82)";
  context.shadowBlur = 14;
  context.strokeStyle = "rgba(255, 170, 174, 0.7)";
  context.lineWidth = 2;
  context.setLineDash([4, 5]);
  context.beginPath();
  context.arc(0, 0, obstacle.radius + 7, animationTime * 0.35, Math.PI * 2 + animationTime * 0.35);
  context.stroke();
  context.setLineDash([]);

  const spikeCount = 8;
  for (let index = 0; index < spikeCount; index += 1) {
    const angle = (index / spikeCount) * Math.PI * 2;
    context.save();
    context.rotate(angle);
    context.fillStyle = "#9c547e";
    context.strokeStyle = "#ffc0ad";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(obstacle.radius * 0.62, -5);
    context.lineTo(obstacle.radius + 7, 0);
    context.lineTo(obstacle.radius * 0.62, 5);
    context.closePath();
    context.fill();
    context.stroke();
    context.restore();
  }

  const core = context.createRadialGradient(-4, -5, 2, 0, 0, obstacle.radius);
  core.addColorStop(0, "#ffe9c2");
  core.addColorStop(0.32, "#ff9f9e");
  core.addColorStop(1, "#9d477f");
  context.fillStyle = core;
  context.beginPath();
  context.arc(0, 0, obstacle.radius * 0.68, 0, Math.PI * 2);
  context.fill();
  context.shadowBlur = 0;
  context.fillStyle = "rgba(255, 238, 216, 0.84)";
  context.beginPath();
  context.arc(-3, -4, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function spawnParticles(x, y, color, count, speed) {
  if (prefersReducedMotion) return;
  for (let index = 0; index < count && particles.length < MAX_PARTICLES; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const velocity = speed * (0.35 + Math.random() * 0.65);
    const lifetime = 0.3 + Math.random() * 0.3;
    particles.push({
      x,
      y,
      velocityX: Math.cos(angle) * velocity,
      velocityY: Math.sin(angle) * velocity,
      size: 1.5 + Math.random() * 2.5,
      color,
      age: 0,
      lifetime,
    });
  }
}

function spawnShockwave(x, y, color, radius, lifetime) {
  if (prefersReducedMotion) return;
  if (shockwaves.length >= MAX_SHOCKWAVES) shockwaves.shift();
  shockwaves.push({ x, y, color, radius, age: 0, lifetime });
}

function updateEffects(delta) {
  for (let index = particles.length - 1; index >= 0; index -= 1) {
    const particle = particles[index];
    particle.age += delta;
    if (particle.age >= particle.lifetime) {
      particles[index] = particles[particles.length - 1];
      particles.pop();
      continue;
    }
    particle.x += particle.velocityX * delta;
    particle.y += particle.velocityY * delta;
    particle.velocityX *= 1 - Math.min(delta * 2.2, 1);
    particle.velocityY += 70 * delta;
  }

  for (let index = shockwaves.length - 1; index >= 0; index -= 1) {
    const shockwave = shockwaves[index];
    shockwave.age += delta;
    if (shockwave.age >= shockwave.lifetime) {
      shockwaves[index] = shockwaves[shockwaves.length - 1];
      shockwaves.pop();
    }
  }
}

function updateVictoryAnimation(delta) {
  if (victoryAnimationTime <= 0) return;
  victoryAnimationTime = Math.max(0, victoryAnimationTime - delta);
  victoryBurstTimer -= delta;
  if (victoryBurstTimer > 0) return;

  const anchor = VICTORY_BURST_ANCHORS[victoryBurstIndex % VICTORY_BURST_ANCHORS.length];
  const color = VICTORY_PARTICLE_COLORS[victoryBurstIndex % VICTORY_PARTICLE_COLORS.length];
  victoryBurstIndex += 1;
  spawnParticles(
    anchor.x + (Math.random() - 0.5) * 34,
    anchor.y + (Math.random() - 0.5) * 28,
    color,
    14,
    150,
  );
  spawnShockwave(anchor.x, anchor.y, color, 62, 0.48);
  victoryBurstTimer = VICTORY_BURST_INTERVAL;
}

function drawEffects() {
  for (const shockwave of shockwaves) {
    const progress = shockwave.age / shockwave.lifetime;
    context.globalAlpha = (1 - progress) * 0.8;
    context.strokeStyle = shockwave.color;
    context.lineWidth = 2.5 * (1 - progress) + 0.5;
    context.beginPath();
    context.arc(shockwave.x, shockwave.y, shockwave.radius * progress, 0, Math.PI * 2);
    context.stroke();
  }

  for (const particle of particles) {
    const progress = particle.age / particle.lifetime;
    context.globalAlpha = 1 - progress;
    context.strokeStyle = particle.color;
    context.lineWidth = particle.size * (1 - progress);
    context.beginPath();
    context.moveTo(particle.x, particle.y);
    context.lineTo(
      particle.x - particle.velocityX * 0.025,
      particle.y - particle.velocityY * 0.025,
    );
    context.stroke();
  }
  context.globalAlpha = 1;
}

function playCanvasEffect(effectClass) {
  if (prefersReducedMotion) return;
  if (screenEffectFrame !== null) cancelAnimationFrame(screenEffectFrame);
  canvasWrap.classList.remove("is-hit", "is-collecting");
  screenEffectFrame = requestAnimationFrame(() => {
    screenEffectFrame = null;
    canvasWrap.classList.add(effectClass);
  });
}

function clearCanvasEffect() {
  if (screenEffectFrame !== null) cancelAnimationFrame(screenEffectFrame);
  screenEffectFrame = null;
  canvasWrap.classList.remove("is-hit", "is-collecting");
}

canvasWrap.addEventListener("animationend", (event) => {
  if (event.target === canvasWrap) canvasWrap.classList.remove("is-hit", "is-collecting");
});

function drawCollectible(collectible) {
  const config = COLLECTIBLE_CONFIGS[collectible.type];
  const bob = Math.sin(animationTime * 3 + collectible.phase) * 3;
  context.save();
  context.translate(collectible.x, collectible.y + bob);
  context.rotate(Math.sin(animationTime * 1.8 + collectible.phase) * 0.08);
  context.shadowColor = config.glow;
  context.shadowBlur = 10 + (Math.sin(animationTime * 5 + collectible.phase) + 1) * 3;
  context.fillStyle = config.color;
  context.strokeStyle = "#fff4d6";
  context.lineWidth = 2;

  if (collectible.type === "coin" || collectible.type === "rareCoin") {
    const radius = collectible.type === "rareCoin" ? 14 : 11;
    const coin = context.createLinearGradient(-radius, -radius, radius, radius);
    coin.addColorStop(0, "#fff2a8");
    coin.addColorStop(0.5, config.color);
    coin.addColorStop(1, "#e99b38");
    context.fillStyle = coin;
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.strokeStyle = "#fff4d6";
    context.beginPath();
    context.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
    context.stroke();
    context.fillRect(-1.5, -radius * 0.48, 3, radius * 0.96);
    if (collectible.type === "rareCoin") {
      context.setLineDash([2, 3]);
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, radius + 3, 0, Math.PI * 2);
      context.stroke();
    }
  } else if (collectible.type === "star") {
    context.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const angle = -Math.PI / 2 + (point * Math.PI) / 5;
      const radius = point % 2 === 0 ? 13 : 6;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
    context.stroke();
  } else if (collectible.type === "relic") {
    context.beginPath();
    for (let point = 0; point < 8; point += 1) {
      const angle = -Math.PI / 2 + (point * Math.PI) / 4;
      const radius = point % 2 === 0 ? 15 : 9;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = "rgba(255, 255, 255, 0.8)";
    context.beginPath();
    context.moveTo(-6, 0);
    context.lineTo(6, 0);
    context.moveTo(0, -6);
    context.lineTo(0, 6);
    context.stroke();
  } else if (collectible.type === "health") {
    context.beginPath();
    context.moveTo(0, 12);
    context.bezierCurveTo(-3, 8, -13, 2, -13, -5);
    context.bezierCurveTo(-13, -13, -3, -14, 0, -7);
    context.bezierCurveTo(3, -14, 13, -13, 13, -5);
    context.bezierCurveTo(13, 2, 3, 8, 0, 12);
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = "#fff4d6";
    context.lineWidth = 2.5;
    context.beginPath();
    context.moveTo(-5, -1);
    context.lineTo(5, -1);
    context.moveTo(0, -6);
    context.lineTo(0, 4);
    context.stroke();
  } else if (collectible.type === "boost") {
    context.beginPath();
    context.moveTo(2, -14);
    context.lineTo(-9, 1);
    context.lineTo(-2, 1);
    context.lineTo(-5, 14);
    context.lineTo(9, -3);
    context.lineTo(2, -3);
    context.closePath();
    context.fill();
    context.stroke();
  } else if (collectible.type === "shield") {
    context.beginPath();
    context.moveTo(0, -14);
    context.lineTo(12, -9);
    context.lineTo(10, 4);
    context.quadraticCurveTo(7, 11, 0, 15);
    context.quadraticCurveTo(-7, 11, -10, 4);
    context.lineTo(-12, -9);
    context.closePath();
    context.fill();
    context.stroke();
  } else {
    const gem = context.createLinearGradient(-12, -14, 12, 14);
    gem.addColorStop(0, "#f5d6ff");
    gem.addColorStop(0.5, config.color);
    gem.addColorStop(1, "#8d5bd8");
    context.fillStyle = gem;
    context.beginPath();
    context.moveTo(0, -14);
    context.lineTo(11, -4);
    context.lineTo(7, 11);
    context.lineTo(-7, 11);
    context.lineTo(-11, -4);
    context.closePath();
    context.fill();
    context.stroke();
    context.strokeStyle = "rgba(255, 255, 255, 0.7)";
    context.beginPath();
    context.moveTo(0, -12);
    context.lineTo(0, 10);
    context.moveTo(-9, -3);
    context.lineTo(9, -3);
    context.stroke();
  }
  context.restore();
}

function createEnemySprite(type) {
  const variant = ENEMY_VARIANTS[type];
  const sprite = document.createElement("canvas");
  sprite.width = 88;
  sprite.height = 72;
  const spriteContext = sprite.getContext("2d");
  const body = spriteContext.createLinearGradient(18, 12, 68, 58);
  body.addColorStop(0, variant.light);
  body.addColorStop(0.42, variant.body);
  body.addColorStop(1, "#292843");

  const aura = spriteContext.createRadialGradient(44, 37, 5, 44, 37, 38);
  aura.addColorStop(0, variant.glow);
  aura.addColorStop(1, "rgba(20, 24, 50, 0)");
  spriteContext.fillStyle = aura;
  spriteContext.fillRect(0, 0, sprite.width, sprite.height);

  spriteContext.save();
  spriteContext.shadowColor = variant.glow;
  spriteContext.shadowBlur = 10;
  spriteContext.fillStyle = body;
  spriteContext.strokeStyle = variant.light;
  spriteContext.lineWidth = 2;

  if (type === 0) {
    spriteContext.beginPath();
    spriteContext.moveTo(44, 5);
    spriteContext.lineTo(53, 25);
    spriteContext.lineTo(79, 39);
    spriteContext.lineTo(55, 42);
    spriteContext.lineTo(49, 59);
    spriteContext.lineTo(39, 59);
    spriteContext.lineTo(33, 42);
    spriteContext.lineTo(9, 39);
    spriteContext.lineTo(35, 25);
    spriteContext.closePath();
    spriteContext.fill();
    spriteContext.stroke();
    spriteContext.fillStyle = variant.cockpit;
    spriteContext.beginPath();
    spriteContext.ellipse(44, 32, 7, 13, 0, 0, Math.PI * 2);
    spriteContext.fill();
    spriteContext.stroke();
    spriteContext.fillStyle = "#fff1bd";
    spriteContext.fillRect(21, 37, 5, 3);
    spriteContext.fillRect(62, 37, 5, 3);
  } else if (type === 1) {
    spriteContext.beginPath();
    spriteContext.ellipse(44, 42, 33, 13, 0, 0, Math.PI * 2);
    spriteContext.fill();
    spriteContext.stroke();
    spriteContext.beginPath();
    spriteContext.ellipse(44, 32, 18, 13, 0, Math.PI, Math.PI * 2);
    spriteContext.fill();
    spriteContext.stroke();
    spriteContext.fillStyle = variant.cockpit;
    spriteContext.beginPath();
    spriteContext.ellipse(44, 35, 8, 7, 0, 0, Math.PI * 2);
    spriteContext.fill();
    spriteContext.fillStyle = "#d4fff0";
    [24, 36, 52, 64].forEach((x) => {
      spriteContext.beginPath();
      spriteContext.arc(x, 43, 2, 0, Math.PI * 2);
      spriteContext.fill();
    });
  } else {
    spriteContext.beginPath();
    spriteContext.moveTo(44, 5);
    spriteContext.lineTo(57, 21);
    spriteContext.lineTo(77, 29);
    spriteContext.lineTo(65, 39);
    spriteContext.lineTo(61, 58);
    spriteContext.lineTo(44, 50);
    spriteContext.lineTo(27, 58);
    spriteContext.lineTo(23, 39);
    spriteContext.lineTo(11, 29);
    spriteContext.lineTo(31, 21);
    spriteContext.closePath();
    spriteContext.fill();
    spriteContext.stroke();
    spriteContext.fillStyle = variant.cockpit;
    spriteContext.beginPath();
    spriteContext.moveTo(44, 19);
    spriteContext.lineTo(56, 31);
    spriteContext.lineTo(44, 43);
    spriteContext.lineTo(32, 31);
    spriteContext.closePath();
    spriteContext.fill();
    spriteContext.fillStyle = "#fff1bd";
    spriteContext.beginPath();
    spriteContext.arc(44, 31, 3, 0, Math.PI * 2);
    spriteContext.fill();
  }

  spriteContext.restore();
  return sprite;
}

function createAsteroid() {
  const radius = 15 + Math.random() * 16;
  const pointCount = 8;
  const vertices = Array.from({ length: pointCount }, (_, index) => {
    const angle = (index / pointCount) * Math.PI * 2;
    const pointRadius = radius * (0.76 + Math.random() * 0.42);
    return {
      x: Math.cos(angle) * pointRadius,
      y: Math.sin(angle) * pointRadius,
    };
  });
  const collisionRadius = vertices.reduce(
    (maximum, vertex) => Math.max(maximum, Math.hypot(vertex.x, vertex.y)),
    0,
  );
  return {
    x: collisionRadius + Math.random() * (width - collisionRadius * 2),
    y: -collisionRadius,
    radius,
    collisionRadius,
    speed: 145 + Math.random() * 100 + Math.min(score * 0.45, 170),
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 2.2,
    vertices,
  };
}

function createEnemy(type, x, y) {
  const horizontalDirection = Math.random() < 0.5 ? -1 : 1;
  const verticalDirection = Math.random() < 0.5 ? -1 : 1;
  const patrolRadiusX = type === 1 ? 66 : type === 2 ? 104 : 92;
  const patrolRadiusY = type === 1 ? 48 : type === 2 ? 34 : 38;
  return {
    type,
    x,
    y,
    width: 56,
    height: 46,
    velocityX: horizontalDirection * (45 + Math.random() * 55),
    velocityY: verticalDirection * (35 + Math.random() * 45),
    phase: Math.random() * Math.PI * 2,
    patrolCenterX: x,
    patrolCenterY: y,
    patrolRadiusX,
    patrolRadiusY,
    patrolPhase: Math.random() * Math.PI * 2,
    attackCooldown: Math.random() * 0.8,
    attackRemaining: 0,
    attackDuration: 0,
    attackElapsed: 0,
    attackStartX: x,
    attackStartY: y,
    targetX: x,
    targetY: y,
    mode: "patrolling",
  };
}

function createEnemyFormation() {
  return [
    createEnemy(0, width * 0.22, height * 0.28),
    createEnemy(1, width * 0.5, height * 0.46),
    createEnemy(2, width * 0.78, height * 0.3),
  ];
}

function getEnemySpeedMultiplier() {
  return Math.min(1 + (currentLevel - 1) * ENEMY_SPEED_PER_LEVEL, MAX_ENEMY_SPEED_MULTIPLIER);
}

function getEnemySpawnInterval() {
  return Math.max(
    MIN_ENEMY_SPAWN_INTERVAL,
    BASE_ENEMY_SPAWN_INTERVAL - (currentLevel - 1) * 0.2,
  );
}

function createCollectible(type, x, y) {
  const config = COLLECTIBLE_CONFIGS[type];
  return {
    type,
    x,
    y,
    width: config.width,
    height: config.height,
    value: config.value,
    phase: Math.random() * Math.PI * 2,
  };
}

function getRandomCollectibleType() {
  if (currentLevel < 3) {
    return COLLECTIBLE_TYPES[Math.floor(Math.random() * COLLECTIBLE_TYPES.length)];
  }
  const rarityRoll = Math.random();
  if (rarityRoll < 0.07) return "rareCoin";
  if (rarityRoll < 0.11) return "relic";
  if (rarityRoll < 0.19) return "health";
  if (rarityRoll < 0.27) return "boost";
  if (rarityRoll < 0.35) return "shield";
  return COLLECTIBLE_TYPES[Math.floor(Math.random() * COLLECTIBLE_TYPES.length)];
}

function findCollectibleSpawnPoint(collectible) {
  const margin = 32;
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const x = margin + Math.random() * (width - margin * 2);
    const y = margin + Math.random() * (height - margin * 2);
    if (currentLevel >= 3) {
      const bounds = {
        left: x - collectible.width / 2,
        right: x + collectible.width / 2,
        top: y - collectible.height / 2,
        bottom: y + collectible.height / 2,
      };
      const overlapsStaticHazard = LEVEL_THREE_OBSTACLES.some((obstacle) =>
        circleOverlapsRectangle(
          { x: obstacle.x, y: obstacle.y, radius: obstacle.radius + 5 },
          bounds,
        ),
      );
      if (
        levelThreeHazardOverlapsPlayer(bounds) ||
        overlapsStaticHazard ||
        enemies.some((enemy) => enemyOverlapsPlayer(enemy, bounds))
      ) {
        continue;
      }
    }
    return { x, y };
  }
  return null;
}

function createCollectibleFormation() {
  return [
    createCollectible("coin", width * 0.66, height * 0.68),
    createCollectible("star", width * 0.8, height * 0.73),
    createCollectible("bonus", width * 0.92, height * 0.62),
  ];
}

function updateEnemyPositions(delta) {
  const speedMultiplier = getEnemySpeedMultiplier();
  if (currentLevel >= 3) {
    for (const enemy of enemies) updateLevelThreeEnemy(enemy, delta, speedMultiplier);
    return;
  }

  for (const enemy of enemies) {
    enemy.x += enemy.velocityX * speedMultiplier * delta;
    enemy.y += enemy.velocityY * speedMultiplier * delta;
    const minX = enemy.width / 2;
    const maxX = width - minX;
    const minY = enemy.height / 2;
    const maxY = height - minY;
    if (enemy.x < minX || enemy.x > maxX) {
      enemy.x = Math.max(minX, Math.min(maxX, enemy.x));
      enemy.velocityX *= -1;
    }
    if (enemy.y < minY || enemy.y > maxY) {
      enemy.y = Math.max(minY, Math.min(maxY, enemy.y));
      enemy.velocityY *= -1;
    }
  }
}

function moveEnemyToward(enemy, targetX, targetY, maxDistance) {
  const distanceX = targetX - enemy.x;
  const distanceY = targetY - enemy.y;
  const distance = Math.hypot(distanceX, distanceY);
  if (distance <= maxDistance) {
    enemy.x = targetX;
    enemy.y = targetY;
    return true;
  }
  if (distance > 0) {
    enemy.x += (distanceX / distance) * maxDistance;
    enemy.y += (distanceY / distance) * maxDistance;
  }
  return false;
}

function updateLevelThreeEnemy(enemy, delta, speedMultiplier) {
  const behavior = LEVEL_THREE_ENEMY_BEHAVIORS[enemy.type];
  const distanceX = player.x - enemy.x;
  const distanceY = player.y - enemy.y;
  const detected = distanceX * distanceX + distanceY * distanceY <= behavior.detectionRange ** 2;
  enemy.patrolPhase += delta * behavior.patrolFrequency * speedMultiplier;
  enemy.attackCooldown = Math.max(0, enemy.attackCooldown - delta);

  if (enemy.type === 0) {
    enemy.mode = detected ? "hunting" : "patrolling";
    const targetX = detected
      ? player.x
      : enemy.patrolCenterX + Math.sin(enemy.patrolPhase) * enemy.patrolRadiusX;
    const targetY = detected
      ? player.y
      : enemy.patrolCenterY + Math.sin(enemy.patrolPhase * 1.7) * enemy.patrolRadiusY;
    const speed = detected ? behavior.chaseSpeed : behavior.patrolSpeed;
    moveEnemyToward(enemy, targetX, targetY, speed * speedMultiplier * delta);
  } else {
    if (enemy.attackRemaining <= 0 && detected && enemy.attackCooldown <= 0) {
      enemy.targetX = player.x;
      enemy.targetY = player.y;
      enemy.attackStartX = enemy.x;
      enemy.attackStartY = enemy.y;
      enemy.attackElapsed = 0;
      const attackDistance = Math.hypot(
        enemy.targetX - enemy.attackStartX,
        enemy.targetY - enemy.attackStartY,
      );
      enemy.attackDuration = Math.max(
        behavior.attackDuration,
        attackDistance / (behavior.attackSpeed * speedMultiplier),
      );
      enemy.attackRemaining = enemy.attackDuration;
      enemy.attackCooldown = behavior.attackCooldown;
    }

    if (enemy.attackRemaining > 0) {
      if (enemy.type === 1) {
        enemy.attackElapsed = Math.min(enemy.attackDuration, enemy.attackElapsed + delta);
        const progress = enemy.attackElapsed / enemy.attackDuration;
        const distanceX = enemy.targetX - enemy.attackStartX;
        const distanceY = enemy.targetY - enemy.attackStartY;
        const distance = Math.hypot(distanceX, distanceY);
        const arc = Math.sin(progress * Math.PI) * Math.min(52, distance * 0.22);
        enemy.x = enemy.attackStartX + distanceX * progress;
        enemy.y = enemy.attackStartY + distanceY * progress;
        if (distance > 0) {
          enemy.x -= (distanceY / distance) * arc;
          enemy.y += (distanceX / distance) * arc;
        }
        enemy.attackRemaining = Math.max(0, enemy.attackDuration - enemy.attackElapsed);
        enemy.mode = "swooping";
      } else {
        enemy.attackRemaining = Math.max(0, enemy.attackRemaining - delta);
        const arrived = moveEnemyToward(
          enemy,
          enemy.targetX,
          enemy.targetY,
          behavior.attackSpeed * speedMultiplier * delta,
        );
        enemy.mode = "charging";
        if (arrived) enemy.attackRemaining = 0;
      }

      if (enemy.attackRemaining === 0) {
        enemy.mode = "patrolling";
      }
    } else {
      enemy.mode = "patrolling";
      const patrolX = enemy.type === 1
        ? Math.cos(enemy.patrolPhase)
        : (2 / Math.PI) * Math.asin(Math.sin(enemy.patrolPhase));
      const patrolY = Math.sin(enemy.patrolPhase * (enemy.type === 1 ? 1 : 2));
      const targetX = enemy.patrolCenterX + patrolX * enemy.patrolRadiusX;
      const targetY = enemy.patrolCenterY + patrolY * enemy.patrolRadiusY;
      moveEnemyToward(enemy, targetX, targetY, behavior.patrolSpeed * speedMultiplier * delta);
    }
  }

  enemy.x = Math.max(enemy.width / 2, Math.min(width - enemy.width / 2, enemy.x));
  enemy.y = Math.max(enemy.height / 2, Math.min(height - enemy.height / 2, enemy.y));
}

function renderScore() {
  score = Math.floor(elapsed * 10) + collectibleScore;
  const formattedScore = String(score).padStart(4, "0");
  if (scoreElement.textContent !== formattedScore) scoreElement.textContent = formattedScore;
  const previousLevel = currentLevel;
  const nextLevel = Math.min(
    MAX_GAME_LEVEL,
    Math.floor(score / LEVEL_SCORE_STEP) + 1,
  );
  if (nextLevel > currentLevel && isGameActive()) playSound("level");
  if (previousLevel < 3 && nextLevel >= 3) {
    levelThreeStartTime = animationTime;
    levelThreeRewardsCollected = 0;
    levelThreeRewardQueue = [...LEVEL_THREE_REWARD_SEQUENCE];
    collectibleSpawnTimer = 0;
  }
  currentLevel = nextLevel;
  const isLevelThree = currentLevel >= 3;
  gamePanel.classList.toggle("is-level-three", isLevelThree);
  levelThreeHudCards.forEach((card) => {
    card.hidden = !isLevelThree;
  });
  if (currentLevel !== previousLevel) drawBackground();
  const formattedLevel = String(currentLevel).padStart(2, "0");
  if (levelElement.textContent !== formattedLevel) levelElement.textContent = formattedLevel;
}

function updateObjective(objective, isComplete) {
  const completeValue = String(isComplete);
  if (objective.dataset.complete === completeValue) return;
  objective.dataset.complete = completeValue;
  objective.querySelector(".mission-check").textContent = isComplete ? "✓" : "○";
}

function renderMissionObjectives() {
  const isLevelThree = currentLevel >= 3;
  const survivalTime = isLevelThree ? getLevelThreeElapsed() : elapsed;
  const survivalTarget = OBJECTIVE_SURVIVAL_SECONDS;
  const rewardCount = isLevelThree ? levelThreeRewardsCollected : rewardsCollected;
  const rewardTarget = isLevelThree ? LEVEL_THREE_OBJECTIVE_REWARDS : OBJECTIVE_COLLECTIBLES;
  const survived = survivalTime >= survivalTarget;
  const reachedScore = isLevelThree || score >= OBJECTIVE_SCORE;
  const collectedRewards = rewardCount >= rewardTarget;

  const survivalText = `${Math.min(Math.floor(survivalTime), survivalTarget)} / ${survivalTarget} sec`;
  const scoreText = isLevelThree ? "LEVEL 3 / 3" : `${Math.min(score, OBJECTIVE_SCORE)} / ${OBJECTIVE_SCORE}`;
  const collectText = `${Math.min(rewardCount, rewardTarget)} / ${rewardTarget}`;
  survivalObjective.querySelector(".mission-name").textContent = isLevelThree
    ? "Survive in Emberfall"
    : "Stay in orbit";
  scoreObjective.querySelector(".mission-name").textContent = isLevelThree
    ? "Reach Level 3"
    : "Reach 500 points";
  collectObjective.querySelector(".mission-name").textContent = isLevelThree
    ? "Collect Emberfall rewards"
    : "Collect 3 rewards";
  if (survivalProgress.textContent !== survivalText) survivalProgress.textContent = survivalText;
  if (scoreProgress.textContent !== scoreText) scoreProgress.textContent = scoreText;
  if (collectProgress.textContent !== collectText) collectProgress.textContent = collectText;
  updateObjective(survivalObjective, survived);
  updateObjective(scoreObjective, reachedScore);
  updateObjective(collectObjective, collectedRewards);

  renderCompletionProgress();
  return survived && reachedScore && collectedRewards;
}

function renderCompletionProgress() {
  let percentage;
  if (boss.active || boss.defeated) {
    percentage = boss.defeated
      ? 100
      : Math.round(((BOSS_MAX_HEALTH - boss.health) / BOSS_MAX_HEALTH) * 100);
  } else {
    const survivalProgressValue = Math.min(getLevelThreeElapsed() / OBJECTIVE_SURVIVAL_SECONDS, 1);
    const rewardsProgressValue = Math.min(
      levelThreeRewardsCollected / LEVEL_THREE_OBJECTIVE_REWARDS,
      1,
    );
    percentage = Math.round(((survivalProgressValue + rewardsProgressValue) / 2) * 100);
  }
  completionValueElement.textContent = `${percentage}%`;
  completionMeter.setAttribute("aria-valuenow", String(percentage));
  completionMeter.setAttribute("aria-valuetext", `${percentage}% complete`);
  completionFill.style.width = `${percentage}%`;
}

function renderHealth() {
  healthValueElement.textContent = `${health} / ${PLAYER_MAX_HEALTH}`;
  healthMeter.setAttribute("aria-valuenow", String(health));
  healthMeter.setAttribute("aria-valuetext", `${health} of ${PLAYER_MAX_HEALTH} health`);
  healthMeter.dataset.state = health === 1 ? "low" : "normal";
  healthFill.style.width = `${(health / PLAYER_MAX_HEALTH) * 100}%`;
}

function renderLives() {
  livesCountElement.textContent = String(lives).padStart(2, "0");
  livesCountElement.setAttribute(
    "aria-label",
    `${lives} ${lives === 1 ? "life" : "lives"} remaining`,
  );
}

function renderCoinCount() {
  coinCountElement.textContent = String(coinsCollected).padStart(2, "0");
  coinCountElement.setAttribute("aria-label", `${coinsCollected} coins collected`);
}

function renderActivePowerUps() {
  const boostActive = player.boostTime > 0;
  const shieldActive = player.shieldTime > 0;
  boostStatusElement.dataset.active = String(boostActive);
  shieldStatusElement.dataset.active = String(shieldActive);
  boostTimeElement.textContent = boostActive ? `${player.boostTime.toFixed(1)}s` : "OFF";
  shieldTimeElement.textContent = shieldActive ? `${player.shieldTime.toFixed(1)}s` : "OFF";
  const activePowerUps = [
    boostActive ? `speed boost for ${player.boostTime.toFixed(1)} seconds` : "",
    shieldActive ? `defensive shield for ${player.shieldTime.toFixed(1)} seconds` : "",
  ].filter(Boolean);
  activePowerUpsElement.setAttribute(
    "aria-label",
    activePowerUps.length ? `Active power-ups: ${activePowerUps.join(", ")}` : "No active power-ups",
  );
}

function renderBossHealth() {
  const formattedHealth = `${boss.health} / ${BOSS_MAX_HEALTH}`;
  const percentage = (boss.health / BOSS_MAX_HEALTH) * 100;
  const phaseLabel = boss.mode === "intro"
    ? "ENTERING THE ARENA"
    : boss.mode === "telegraph"
      ? `WARNING: ${BOSS_ATTACK_LABELS[boss.pattern]}`
      : boss.mode === "attack"
        ? BOSS_ATTACK_LABELS[boss.pattern]
        : boss.mode === "exposed"
          ? "CORE EXPOSED - FIRE!"
          : "EMBERFALL WARDEN";
  bossHud.hidden = !boss.active;
  bossPhaseElement.dataset.state = boss.mode;
  if (bossPhaseElement.textContent !== phaseLabel) bossPhaseElement.textContent = phaseLabel;
  if (bossHealthValueElement.textContent !== formattedHealth) {
    bossHealthValueElement.textContent = formattedHealth;
  }
  if (bossHealthFill.style.width !== `${percentage}%`) {
    bossHealthFill.style.width = `${percentage}%`;
  }
  bossHealthMeter.setAttribute("aria-valuenow", String(boss.health));
  bossHealthMeter.setAttribute("aria-valuetext", `${boss.health} of ${BOSS_MAX_HEALTH} boss health`);
  const instructions = boss.mode === "exposed"
    ? "CORE OPEN - hold X or FIRE to attack"
    : boss.mode === "telegraph" && boss.pattern === "fan"
      ? "Sidestep the marked fan, then fire on the open core"
      : boss.mode === "telegraph" && boss.pattern === "rain"
        ? "Leave the glowing lanes before cinders fall"
        : boss.mode === "telegraph" && boss.pattern === "ring"
          ? "Use the marked safe gap to cross the ash ring"
          : "Dodge the attack, then fire when the core opens";
  if (bossInstructionElement.textContent !== instructions) {
    bossInstructionElement.textContent = instructions;
  }
  renderCompletionProgress();
}

function renderTimer() {
  const totalSeconds = Math.floor(elapsed);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  if (timerElement.textContent !== formattedTime) timerElement.textContent = formattedTime;
}

function setGameStatus(state) {
  gameStatusCard.dataset.state = state;
  const labels = {
    ready: "READY",
    playing: "IN FLIGHT",
    damaged: "DAMAGED",
    paused: "PAUSED",
    completed: "COMPLETE",
    "game-over": "GAME OVER",
  };
  gameStatusElement.textContent = labels[state] || "READY";
}

function isGameActive() {
  return gameState === "playing" || gameState === "damaged";
}

function syncGameControls() {
  const isReady = gameState === "ready";
  const isPaused = gameState === "paused";
  const isFinished = gameState === "game-over" || gameState === "completed";
  pauseButton.disabled = isReady || isFinished;
  pauseButton.textContent = isPaused ? "Resume" : "Pause";
  pauseButton.setAttribute("aria-label", isPaused ? "Resume game" : "Pause game");
  restartButton.disabled = isReady;
  pauseBanner.classList.toggle("is-visible", isPaused);
  pauseBanner.setAttribute("aria-hidden", String(!isPaused));
}

function pressTouchControl(button, inputId) {
  if (!isGameActive() || activeTouchInputs.has(inputId)) return;
  const key = button.dataset.controlKey;
  activeTouchInputs.set(inputId, { key, button });
  keys.add(key);
  button.classList.add("is-pressed");
  button.setAttribute("aria-pressed", "true");
}

function releaseTouchControl(inputId) {
  const activeInput = activeTouchInputs.get(inputId);
  if (!activeInput) return;
  activeTouchInputs.delete(inputId);
  const anotherTouchHoldsKey = [...activeTouchInputs.values()].some((input) => input.key === activeInput.key);
  if (!keyboardKeys.has(activeInput.key) && !anotherTouchHoldsKey) keys.delete(activeInput.key);
  const anotherInputHoldsButton = [...activeTouchInputs.values()].some((input) => input.button === activeInput.button);
  if (!anotherInputHoldsButton) {
    activeInput.button.classList.remove("is-pressed");
    activeInput.button.setAttribute("aria-pressed", "false");
  }
}

function clearInput() {
  keys.clear();
  keyboardKeys.clear();
  activeTouchInputs.clear();
  touchControlButtons.forEach((button) => {
    button.classList.remove("is-pressed");
    button.setAttribute("aria-pressed", "false");
  });
}

function releaseTouchInputsForButton(button) {
  for (const [inputId, input] of activeTouchInputs) {
    if (input.button === button) releaseTouchControl(inputId);
  }
}

function togglePause() {
  if (isGameActive()) {
    pausedFromDamaged = gameState === "damaged";
    gameState = "paused";
    stopGameFrame();
    clearInput();
    stopMusic();
    setGameStatus("paused");
    syncGameControls();
  } else if (gameState === "paused") {
    gameState = pausedFromDamaged && damageStateTime > 0 ? "damaged" : "playing";
    pausedFromDamaged = false;
    clearInput();
    lastFrame = performance.now();
    setGameStatus(gameState);
    syncGameControls();
    startMusic();
    drawScene();
    scheduleGameFrame();
  }
}

function canUseLevelThreeAbilities() {
  return isGameActive() && currentLevel >= 3;
}

function activateJump() {
  if (
    !canUseLevelThreeAbilities() ||
    player.jumpsUsed >= 2 ||
    (player.jumpsUsed === 1 && player.jumpHeight <= 0)
  ) {
    return false;
  }
  player.jumpsUsed += 1;
  player.jumpVelocity = player.jumpsUsed === 1 ? 520 : 460;
  spawnParticles(player.x, player.y + PLAYER_HEIGHT / 2, "#8de8f5", 10, 100);
  playSound("jump");
  return true;
}

function activateSpeedBoost() {
  if (
    !canUseLevelThreeAbilities() ||
    player.boostTime > 0 ||
    player.boostCooldown > 0
  ) {
    return false;
  }
  player.boostTime = LEVEL_THREE_BOOST_DURATION;
  player.boostCooldown = LEVEL_THREE_BOOST_COOLDOWN;
  spawnParticles(player.x, player.y, "#83ecff", 14, 130);
  return true;
}

function activateShield() {
  if (
    !canUseLevelThreeAbilities() ||
    player.shieldTime > 0 ||
    player.shieldCooldown > 0
  ) {
    return false;
  }
  player.shieldTime = LEVEL_THREE_SHIELD_DURATION;
  player.shieldCooldown = LEVEL_THREE_SHIELD_COOLDOWN;
  spawnShockwave(player.x, player.y, "rgba(130, 245, 237, 0.85)", 68, 0.38);
  return true;
}

function updateLevelThreeAbilities(delta) {
  if (currentLevel < 3) {
    renderActivePowerUps();
    return;
  }

  player.boostTime = Math.max(0, player.boostTime - delta);
  player.boostCooldown = Math.max(0, player.boostCooldown - delta);
  player.shieldTime = Math.max(0, player.shieldTime - delta);
  player.shieldCooldown = Math.max(0, player.shieldCooldown - delta);

  if (player.jumpHeight > 0 || player.jumpVelocity > 0) {
    player.jumpVelocity -= LEVEL_THREE_JUMP_GRAVITY * delta;
    player.jumpHeight = Math.min(
      LEVEL_THREE_MAX_JUMP_HEIGHT,
      player.jumpHeight + player.jumpVelocity * delta,
    );
    if (player.jumpHeight === LEVEL_THREE_MAX_JUMP_HEIGHT && player.jumpVelocity > 0) {
      player.jumpVelocity = 0;
    }
    if (player.jumpHeight <= 0) {
      player.jumpHeight = 0;
      player.jumpVelocity = 0;
      player.jumpsUsed = 0;
    }
  }
  renderActivePowerUps();
}

function damagePlayer() {
  if (!isGameActive() || invulnerabilityTime > 0) return;
  if (
    currentLevel >= 3 &&
    (player.shieldTime > 0 || player.jumpHeight > LEVEL_THREE_JUMP_DODGE_HEIGHT)
  ) {
    return;
  }
  spawnParticles(player.x, player.y, "#ff91aa", 24, 220);
  spawnShockwave(player.x, player.y, "rgba(255, 133, 166, 0.9)", 96, 0.42);
  playCanvasEffect("is-hit");
  health = Math.max(0, health - 1);
  invulnerabilityTime = DAMAGE_COOLDOWN;
  playSound("collision");
  if (health === 0) {
    lives = Math.max(0, lives - 1);
    renderLives();
    if (lives === 0) {
      renderHealth();
      endGame();
      return;
    }
    health = PLAYER_MAX_HEALTH;
    player.x = width / 2;
    player.y = height - 55;
    player.jumpHeight = 0;
    player.jumpVelocity = 0;
    player.jumpsUsed = 0;
    player.boostTime = 0;
    player.shieldTime = 0;
    renderActivePowerUps();
  }
  damageStateTime = DAMAGE_COOLDOWN;
  gameState = "damaged";
  setGameStatus("damaged");
  renderHealth();
}

function initializeAudio() {
  if (!audioContext) {
    audioContext = new window.AudioContext();
    masterGain = audioContext.createGain();
    masterGain.gain.value = isMuted ? 0 : 0.65;
    masterGain.connect(audioContext.destination);
  }
  if (audioContext.state === "suspended") audioContext.resume();
}

function playTone(startFrequency, endFrequency, duration, waveform, volume, delay = 0) {
  const startTime = audioContext.currentTime + delay;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(startFrequency, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
}

function playSound(sound) {
  if (isMuted) return;
  initializeAudio();
  if (sound === "rare") {
    playTone(720, 1240, 0.18, "sine", 0.12);
    playTone(960, 1560, 0.28, "triangle", 0.1, 0.08);
  } else if (sound === "relic") {
    playTone(440, 880, 0.3, "triangle", 0.13);
    playTone(660, 1320, 0.36, "sine", 0.09, 0.12);
  } else if (sound === "health") {
    playTone(360, 720, 0.22, "sine", 0.11);
  } else if (sound === "powerup") {
    playTone(320, 920, 0.26, "triangle", 0.12);
    playTone(680, 1180, 0.24, "sine", 0.08, 0.1);
  } else if (sound === "jump") {
    playTone(190, 520, 0.16, "triangle", 0.14);
  } else if (sound === "coin") {
    playTone(660, 1050, 0.16, "sine", 0.14);
    playTone(880, 1320, 0.18, "sine", 0.1, 0.07);
  } else if (sound === "collect") {
    playTone(480, 880, 0.2, "sine", 0.11);
  } else if (sound === "collision") {
    playTone(180, 55, 0.28, "sawtooth", 0.16);
  } else if (sound === "level") {
    playTone(440, 660, 0.24, "triangle", 0.13);
    playTone(660, 990, 0.32, "triangle", 0.1, 0.14);
  } else if (sound === "boss-start") {
    playTone(190, 95, 0.48, "sawtooth", 0.14);
    playTone(280, 140, 0.6, "triangle", 0.1, 0.14);
  } else if (sound === "boss-warning") {
    playTone(420, 230, 0.22, "square", 0.06);
  } else if (sound === "boss-fire") {
    playTone(260, 110, 0.2, "sawtooth", 0.1);
  } else if (sound === "boss-hit") {
    playTone(560, 250, 0.12, "triangle", 0.09);
  } else if (sound === "boss-defeat") {
    playTone(520, 160, 0.55, "triangle", 0.13);
    playTone(780, 260, 0.7, "sine", 0.1, 0.12);
  } else if (sound === "player-fire") {
    playTone(760, 420, 0.09, "sine", 0.045);
  } else if (sound === "victory") {
    playTone(523, 784, 0.28, "triangle", 0.14);
    playTone(784, 1047, 0.38, "triangle", 0.12, 0.16);
  }
}

function playMusicStep() {
  if (isMuted || !audioContext) return;
  const notes = [261.63, 329.63, 392, 329.63, 220, 261.63, 349.23, 293.66];
  const note = notes[musicStep % notes.length];
  playTone(note, note * 1.005, 0.42, "sine", 0.035);
  if (musicStep % 4 === 0) playTone(note / 2, note / 2, 0.72, "triangle", 0.025);
  musicStep += 1;
}

function startMusic() {
  if (musicTimer !== null) return;
  initializeAudio();
  musicStep = 0;
  playMusicStep();
  musicTimer = window.setInterval(playMusicStep, 460);
}

function stopMusic() {
  if (musicTimer === null) return;
  window.clearInterval(musicTimer);
  musicTimer = null;
}

function updateSoundButton() {
  const label = isMuted ? "Unmute" : "Mute";
  soundLabel.textContent = label;
  soundToggleButton.setAttribute("aria-label", `${label} audio`);
  soundToggleButton.setAttribute("aria-pressed", String(isMuted));
  soundToggleButton.dataset.muted = String(isMuted);
  if (masterGain) {
    masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.65, audioContext.currentTime, 0.03);
  }
}

function addCollectedScore(points) {
  collectibleScore += points;
  rewardsCollected += 1;
  renderScore();
  renderRewardCount();
}

function renderRewardCount() {
  const formattedCount = String(rewardsCollected).padStart(2, "0");
  if (rewardCountElement.textContent !== formattedCount) {
    rewardCountElement.textContent = formattedCount;
  }
  rewardCountElement.setAttribute("aria-label", `${rewardsCollected} rewards collected`);
}

function applyCollectibleEffect(type) {
  if (type === "health") {
    health = Math.min(PLAYER_MAX_HEALTH, health + 1);
    renderHealth();
  } else if (type === "boost" && currentLevel >= 3) {
    player.boostTime = Math.max(player.boostTime, LEVEL_THREE_BOOST_DURATION);
    player.boostCooldown = 0;
  } else if (type === "shield" && currentLevel >= 3) {
    player.shieldTime = Math.max(player.shieldTime, LEVEL_THREE_SHIELD_DURATION);
    player.shieldCooldown = 0;
  }
  renderActivePowerUps();
}

function startBossFight() {
  if (boss.active || boss.defeated) return;
  boss.active = true;
  boss.health = BOSS_MAX_HEALTH;
  boss.mode = "intro";
  boss.modeTime = 1.45;
  boss.attackIndex = 0;
  boss.x = width / 2;
  boss.y = -82;
  boss.hitFlash = 0;
  boss.targetLanes = [];
  playerProjectiles = [];
  bossProjectiles = [];
  playerShotCooldown = 0;
  asteroids = [];
  enemies = [];
  collectibles = [];
  spawnTimer = Number.POSITIVE_INFINITY;
  enemySpawnTimer = Number.POSITIVE_INFINITY;
  collectibleSpawnTimer = Number.POSITIVE_INFINITY;
  player.x = width / 2;
  player.y = height - 55;
  player.jumpHeight = 0;
  player.jumpVelocity = 0;
  player.jumpsUsed = 0;
  player.boostTime = 0;
  player.boostCooldown = 0;
  player.shieldTime = 0;
  player.shieldCooldown = 0;
  health = PLAYER_MAX_HEALTH;
  invulnerabilityTime = 1.8;
  renderHealth();
  renderActivePowerUps();
  touchFireButton.hidden = false;
  renderBossHealth();
  spawnShockwave(width / 2, height / 2, "rgba(255, 139, 76, 0.9)", 168, 0.8);
  playSound("boss-start");
}

function beginBossTelegraph() {
  boss.mode = "telegraph";
  boss.modeTime = BOSS_WARNING_DURATION;
  boss.pattern = BOSS_ATTACK_PATTERNS[boss.attackIndex % BOSS_ATTACK_PATTERNS.length];
  boss.attackIndex += 1;
  boss.targetAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
  boss.targetLanes = [
    Math.max(34, Math.min(width - 34, player.x - 118)),
    Math.max(34, Math.min(width - 34, player.x)),
    Math.max(34, Math.min(width - 34, player.x + 118)),
  ];
  renderBossHealth();
  playSound("boss-warning");
}

function launchBossAttack() {
  boss.mode = "attack";
  boss.modeTime = 0.38;
  const originX = boss.x;
  const originY = boss.y + 38;
  const addProjectile = (angle, speed, radius = 9, color = "#ff754d") => {
    bossProjectiles.push({
      x: originX,
      y: originY,
      velocityX: Math.cos(angle) * speed,
      velocityY: Math.sin(angle) * speed,
      radius,
      color,
    });
  };

  if (boss.pattern === "fan") {
    for (const spread of [-0.28, 0, 0.28]) {
      addProjectile(boss.targetAngle + spread, 228, 9);
    }
  } else if (boss.pattern === "rain") {
    for (const laneX of boss.targetLanes) {
      bossProjectiles.push({
        x: laneX,
        y: 154,
        velocityX: Math.max(-35, Math.min(35, (laneX - boss.x) * 0.08)),
        velocityY: 285,
        radius: 11,
        color: "#ff9b52",
      });
    }
  } else {
    const projectileCount = 12;
    for (let index = 0; index < projectileCount; index += 1) {
      const angle = (index / projectileCount) * Math.PI * 2;
      const angleToGap = Math.atan2(
        Math.sin(angle - boss.targetAngle),
        Math.cos(angle - boss.targetAngle),
      );
      if (Math.abs(angleToGap) < 0.48) continue;
      addProjectile(angle, 194, 8, "#ff9b68");
    }
  }
  renderBossHealth();
  playSound("boss-fire");
}

function firePlayerShot() {
  if (!boss.active || !isGameActive() || playerShotCooldown > 0) return;
  const dx = boss.x - player.x;
  const dy = boss.y - player.y;
  const distance = Math.max(1, Math.hypot(dx, dy));
  const speed = 650;
  playerProjectiles.push({
    x: player.x,
    y: player.y - PLAYER_HEIGHT * 0.42 - player.jumpHeight,
    velocityX: (dx / distance) * speed,
    velocityY: (dy / distance) * speed,
    radius: 5,
  });
  playerShotCooldown = BOSS_PLAYER_SHOT_COOLDOWN;
  playSound("player-fire");
}

function applyBossHit() {
  if (boss.mode !== "exposed") {
    spawnParticles(boss.x, boss.y - 8, "#ffd89a", 5, 90);
    return;
  }
  boss.health = Math.max(0, boss.health - 1);
  boss.hitFlash = 0.14;
  spawnParticles(boss.x, boss.y - 8, "#a9ffe1", 10, 130);
  spawnShockwave(boss.x, boss.y - 8, "rgba(140, 255, 220, 0.9)", 42, 0.24);
  playSound("boss-hit");
  renderBossHealth();
  if (boss.health === 0) {
    boss.active = false;
    boss.defeated = true;
    boss.mode = "defeated";
    bossProjectiles = [];
    playerProjectiles = [];
    touchFireButton.hidden = true;
    bossHud.hidden = true;
    spawnParticles(boss.x, boss.y, "#ffc66f", 44, 260);
    spawnShockwave(boss.x, boss.y, "rgba(255, 199, 111, 0.95)", 190, 0.8);
    playSound("boss-defeat");
  }
}

function updateBoss(delta) {
  if (!boss.active) return;
  boss.hitFlash = Math.max(0, boss.hitFlash - delta);
  playerShotCooldown = Math.max(0, playerShotCooldown - delta);
  if (boss.mode === "intro") {
    const progress = 1 - boss.modeTime / 1.45;
    boss.y = -82 + (112 + 82) * Math.min(progress, 1);
    boss.modeTime -= delta;
    if (boss.modeTime <= 0) beginBossTelegraph();
  } else {
    boss.x = width / 2 + Math.sin(animationTime * 0.72) * 148;
    boss.y = 112 + Math.sin(animationTime * 1.9) * 8;
    boss.modeTime -= delta;
    if (boss.mode === "telegraph" && boss.modeTime <= 0) {
      launchBossAttack();
    } else if (boss.mode === "attack" && boss.modeTime <= 0) {
      boss.mode = "exposed";
      boss.modeTime = BOSS_EXPOSED_DURATION;
      renderBossHealth();
    } else if (boss.mode === "exposed" && boss.modeTime <= 0) {
      beginBossTelegraph();
    }
  }

  if (keys.has("x")) firePlayerShot();

  const bossBounds = {
    left: boss.x - boss.width * 0.38,
    right: boss.x + boss.width * 0.38,
    top: boss.y - boss.height * 0.38,
    bottom: boss.y + boss.height * 0.42,
  };
  const remainingPlayerShots = [];
  for (const projectile of playerProjectiles) {
    projectile.x += projectile.velocityX * delta;
    projectile.y += projectile.velocityY * delta;
    if (
      projectile.x < -projectile.radius ||
      projectile.x > width + projectile.radius ||
      projectile.y < -projectile.radius ||
      projectile.y > height + projectile.radius
    ) {
      continue;
    }
    if (circleOverlapsRectangle(projectile, bossBounds)) {
      applyBossHit();
      if (boss.defeated) return;
      continue;
    }
    remainingPlayerShots.push(projectile);
  }
  playerProjectiles = remainingPlayerShots;

  const playerBounds = getPlayerBounds();
  const remainingBossShots = [];
  for (const projectile of bossProjectiles) {
    projectile.x += projectile.velocityX * delta;
    projectile.y += projectile.velocityY * delta;
    if (circleOverlapsRectangle(projectile, playerBounds)) {
      damagePlayer();
      if (!isGameActive()) return;
      continue;
    }
    if (
      projectile.x > -projectile.radius &&
      projectile.x < width + projectile.radius &&
      projectile.y > -projectile.radius &&
      projectile.y < height + projectile.radius
    ) {
      remainingBossShots.push(projectile);
    }
  }
  bossProjectiles = remainingBossShots;

  if (rectanglesOverlap(playerBounds, bossBounds)) {
    damagePlayer();
  }
}

function update(delta) {
  elapsed += delta;
  invulnerabilityTime = Math.max(0, invulnerabilityTime - delta);
  if (gameState === "damaged") {
    damageStateTime = Math.max(0, damageStateTime - delta);
    if (damageStateTime === 0) {
      gameState = "playing";
      setGameStatus("playing");
    }
  }
  renderScore();
  renderTimer();
  updateLevelThreeAbilities(delta);

  let directionX = 0;
  let directionY = 0;
  if (keys.has("arrowleft") || keys.has("a")) directionX -= 1;
  if (keys.has("arrowright") || keys.has("d")) directionX += 1;
  if (keys.has("arrowup") || keys.has("w")) directionY -= 1;
  if (keys.has("arrowdown") || keys.has("s")) directionY += 1;

  const movementLength = Math.hypot(directionX, directionY);
  const running = movementLength > 0 && keys.has("shift");
  const boosted = player.boostTime > 0;
  player.animationState = movementLength === 0 ? "idle" : running || boosted ? "running" : "walking";
  if (movementLength > 0) {
    const speedMultiplier = Math.min((running ? 1.45 : 1) * (boosted ? 1.65 : 1), 2.1);
    const movement = (player.speed * speedMultiplier * delta) / movementLength;
    player.x += directionX * movement;
    player.y += directionY * movement;
  }
  player.x = Math.max(PLAYER_WIDTH / 2, Math.min(width - PLAYER_WIDTH / 2, player.x));
  player.y = Math.max(PLAYER_HEIGHT / 2, Math.min(height - PLAYER_HEIGHT / 2, player.y));

  if (!boss.active) {
    spawnTimer -= delta;
    if (spawnTimer <= 0) {
      asteroids.push(createAsteroid());
      spawnTimer = Math.max(0.27, 0.88 - elapsed * 0.008) * (0.72 + Math.random() * 0.56);
    }

    enemySpawnTimer -= delta;
    if (enemySpawnTimer <= 0) {
      if (enemies.length < MAX_ENEMIES) {
        const type = Math.floor(Math.random() * enemySprites.length);
        const marginX = 32;
        const marginY = 32;
        enemies.push(
          createEnemy(
            type,
            marginX + Math.random() * (width - marginX * 2),
            marginY + Math.random() * (height * 0.55 - marginY),
          ),
        );
      }
      enemySpawnTimer = getEnemySpawnInterval() * (0.8 + Math.random() * 0.4);
    }

    collectibleSpawnTimer -= delta;
    if (collectibleSpawnTimer <= 0) {
      if (collectibles.length < MAX_COLLECTIBLES) {
        const queuedType = currentLevel >= 3 ? levelThreeRewardQueue[0] : null;
        const collectible = createCollectible(
          queuedType || getRandomCollectibleType(),
          0,
          0,
        );
        const spawnPoint = findCollectibleSpawnPoint(collectible);
        if (spawnPoint) {
          collectible.x = spawnPoint.x;
          collectible.y = spawnPoint.y;
          collectibles.push(collectible);
          if (queuedType) levelThreeRewardQueue.shift();
        }
      }
      collectibleSpawnTimer = 2.4 + Math.random() * 1.2;
    }
  }

  const playerBounds = getPlayerBounds();
  for (const enemy of enemies) {
    if (enemyOverlapsPlayer(enemy, playerBounds)) {
      damagePlayer();
      if (!isGameActive()) return;
    }
  }

  if (currentLevel >= 3) {
    for (const obstacle of LEVEL_THREE_OBSTACLES) {
      if (circleOverlapsRectangle(
        { x: obstacle.x, y: obstacle.y, radius: obstacle.radius + 5 },
        playerBounds,
      )) {
        damagePlayer();
        if (!isGameActive()) return;
      }
    }
    if (levelThreeHazardOverlapsPlayer(playerBounds)) {
      damagePlayer();
      if (!isGameActive()) return;
    }
  }

  const remainingCollectibles = [];
  for (const collectible of collectibles) {
    const collectibleBounds = {
      left: collectible.x - collectible.width / 2,
      right: collectible.x + collectible.width / 2,
      top: collectible.y - collectible.height / 2,
      bottom: collectible.y + collectible.height / 2,
    };
    if (rectanglesOverlap(playerBounds, collectibleBounds)) {
      const collectibleConfig = COLLECTIBLE_CONFIGS[collectible.type];
      const isSpecialReward = !COLLECTIBLE_TYPES.includes(collectible.type);
      if (collectible.type === "coin" || collectible.type === "rareCoin") {
        coinsCollected += 1;
        renderCoinCount();
      }
      if (currentLevel >= 3) levelThreeRewardsCollected += 1;
      spawnParticles(
        collectible.x,
        collectible.y,
        collectibleConfig.color,
        isSpecialReward ? 28 : 16,
        isSpecialReward ? 190 : 150,
      );
      spawnShockwave(
        collectible.x,
        collectible.y,
        collectibleConfig.glow,
        isSpecialReward ? 78 : 52,
        isSpecialReward ? 0.46 : 0.32,
      );
      playCanvasEffect("is-collecting");
      playSound(collectibleConfig.sound);
      applyCollectibleEffect(collectible.type);
      addCollectedScore(collectible.value);
    } else {
      remainingCollectibles.push(collectible);
    }
  }
  collectibles = remainingCollectibles;

  for (const asteroid of asteroids) {
    asteroid.y += asteroid.speed * delta;
    asteroid.rotation += asteroid.spin * delta;
    if (circleOverlapsRectangle(
      { x: asteroid.x, y: asteroid.y, radius: asteroid.collisionRadius },
      playerBounds,
    )) {
      damagePlayer();
      if (!isGameActive()) return;
    }
  }

  asteroids = asteroids.filter((asteroid) => asteroid.y < height + asteroid.collisionRadius);
  const objectivesComplete = renderMissionObjectives();
  if (boss.active) updateBoss(delta);
  if (!isGameActive()) return;
  if (boss.defeated) {
    winGame();
  } else if (objectivesComplete && !boss.active) {
    if (currentLevel >= 3) startBossFight();
    else winGame();
  }
}

function scheduleGameFrame() {
  if (gameFrameId === null) gameFrameId = requestAnimationFrame(frame);
}

function stopGameFrame() {
  if (gameFrameId === null) return;
  cancelAnimationFrame(gameFrameId);
  gameFrameId = null;
}

function frame(timestamp) {
  gameFrameId = null;
  const delta = Math.max(0, Math.min((timestamp - lastFrame) / 1000, 0.033));
  lastFrame = timestamp;
  if (gameState === "paused") return;
  animationTime += delta;
  if (isGameActive()) updateEnemyPositions(delta);
  if (isGameActive()) update(delta);
  updateVictoryAnimation(delta);
  updateEffects(delta);
  drawScene();
  if (
    gameState === "ready" ||
    isGameActive() ||
    particles.length ||
    shockwaves.length ||
    victoryAnimationTime > 0
  ) {
    scheduleGameFrame();
  }
}

function startGame() {
  clearInput();
  victoryAnimationTime = 0;
  victoryBurstTimer = 0;
  victoryBurstIndex = 0;
  asteroids = [];
  enemies = createEnemyFormation();
  playerProjectiles = [];
  bossProjectiles = [];
  playerShotCooldown = 0;
  boss.active = false;
  boss.defeated = false;
  boss.health = BOSS_MAX_HEALTH;
  boss.mode = "inactive";
  boss.modeTime = 0;
  boss.pattern = "fan";
  boss.attackIndex = 0;
  boss.hitFlash = 0;
  bossHud.hidden = true;
  touchFireButton.hidden = true;
  elapsed = 0;
  collectibleScore = 0;
  rewardsCollected = 0;
  coinsCollected = 0;
  levelThreeRewardsCollected = 0;
  levelThreeRewardQueue = [];
  currentLevel = 1;
  levelThreeStartTime = animationTime;
  damageStateTime = 0;
  pausedFromDamaged = false;
  drawBackground();
  player.jumpHeight = 0;
  player.jumpVelocity = 0;
  player.jumpsUsed = 0;
  player.boostTime = 0;
  player.boostCooldown = 0;
  player.shieldTime = 0;
  player.shieldCooldown = 0;
  health = PLAYER_MAX_HEALTH;
  lives = PLAYER_MAX_LIVES;
  invulnerabilityTime = 0;
  spawnTimer = 0.65;
  enemySpawnTimer = 2.8;
  collectibleSpawnTimer = 1.8;
  player.x = width / 2;
  player.y = height - 55;
  player.animationState = "idle";
  collectibles = createCollectibleFormation();
  particles.length = 0;
  shockwaves.length = 0;
  clearCanvasEffect();
  renderScore();
  renderRewardCount();
  renderLives();
  renderCoinCount();
  renderActivePowerUps();
  renderMissionObjectives();
  renderTimer();
  renderHealth();
  setGameStatus("playing");
  gameState = "playing";
  syncGameControls();
  overlay.classList.remove("is-game-over", "is-victory");
  gameOverStats.hidden = true;
  achievementCard.hidden = true;
  overlay.classList.add("is-hidden");
  lastFrame = performance.now();
  startMusic();
  drawScene();
  scheduleGameFrame();
}

function renderFinalRunSummary() {
  finalScoreElement.textContent = String(score).padStart(4, "0");
  finalLevelElement.textContent = String(currentLevel).padStart(2, "0");
  finalCoinsElement.textContent = String(coinsCollected).padStart(2, "0");
  finalRewardsElement.textContent = String(rewardsCollected).padStart(2, "0");
}

function endGame() {
  gameState = "game-over";
  victoryAnimationTime = 0;
  victoryBurstTimer = 0;
  damageStateTime = 0;
  bossHud.hidden = true;
  touchFireButton.hidden = true;
  stopMusic();
  setGameStatus("game-over");
  syncGameControls();
  clearInput();
  player.animationState = "idle";
  invulnerabilityTime = 0;
  renderFinalRunSummary();
  gameOverStats.hidden = false;
  achievementCard.hidden = true;
  overlay.classList.remove("is-victory");
  overlay.classList.add("is-game-over");
  overlay.classList.remove("is-hidden");
  overlayKicker.textContent = "RUN COMPLETE";
  overlayTitle.textContent = "Game over";
  overlayCopy.textContent = "All lives lost. Ready for another flight?";
  buttonLabel.textContent = "Try again";
  drawScene();
}

function winGame() {
  if (gameState === "completed") return;
  gameState = "completed";
  victoryAnimationTime = prefersReducedMotion ? 0 : VICTORY_CELEBRATION_DURATION;
  victoryBurstTimer = 0;
  victoryBurstIndex = 0;
  bossHud.hidden = true;
  touchFireButton.hidden = true;
  stopMusic();
  playSound("victory");
  setGameStatus("completed");
  syncGameControls();
  clearInput();
  player.animationState = "idle";
  renderFinalRunSummary();
  gameOverStats.hidden = false;
  achievementCard.hidden = false;
  overlay.classList.remove("is-game-over");
  overlay.classList.add("is-victory");
  overlay.classList.remove("is-hidden");
  overlayKicker.textContent = "WARDEN DEFEATED";
  overlayTitle.textContent = "Starfall Ace";
  overlayCopy.textContent = "Emberfall is safe. Your Level 3 run is complete.";
  buttonLabel.textContent = "Replay full run";
  drawScene();
}

playButton.addEventListener("click", startGame);
pauseButton.addEventListener("click", togglePause);
restartButton.addEventListener("click", startGame);

soundToggleButton.addEventListener("click", () => {
  isMuted = !isMuted;
  updateSoundButton();
  if (!isMuted && isGameActive()) startMusic();
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const wasPressed = keys.has(key);
  if ((key === "p" || key === "escape") && (isGameActive() || gameState === "paused")) {
    event.preventDefault();
    if (!event.repeat) togglePause();
    return;
  }
  if (key === " " && gameState === "paused") {
    event.preventDefault();
    if (!event.repeat) togglePause();
    return;
  }
  if (key === " " && ["ready", "game-over", "completed"].includes(gameState)) {
    event.preventDefault();
    if (!event.repeat && !wasPressed) startGame();
    return;
  }
  if ([" ", "e", "q"].includes(key)) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    if (!isGameActive() || event.repeat || wasPressed) return;
    keys.add(key);
    keyboardKeys.add(key);
    if (currentLevel >= 3) {
      if (key === " ") activateJump();
      else if (key === "e") activateSpeedBoost();
      else activateShield();
    }
    return;
  }
  if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d", "shift", "x"].includes(key)) {
    event.preventDefault();
    if (isGameActive()) {
      keys.add(key);
      keyboardKeys.add(key);
    }
  }
});

window.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  keyboardKeys.delete(key);
  if (![...activeTouchInputs.values()].some((input) => input.key === key)) keys.delete(key);
});

window.addEventListener("blur", clearInput);

touchControlButtons.forEach((button) => {
  button.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    pressTouchControl(button, `pointer-${event.pointerId}`);
  });

  const releasePointer = (event) => releaseTouchControl(`pointer-${event.pointerId}`);
  button.addEventListener("pointerup", releasePointer);
  button.addEventListener("pointercancel", releasePointer);
  button.addEventListener("lostpointercapture", releasePointer);

  button.addEventListener("keydown", (event) => {
    if (![" ", "enter"].includes(event.key.toLowerCase())) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) pressTouchControl(button, `keyboard-${event.code}`);
  });

  button.addEventListener("keyup", (event) => {
    if (![" ", "enter"].includes(event.key.toLowerCase())) return;
    event.preventDefault();
    event.stopPropagation();
    releaseTouchControl(`keyboard-${event.code}`);
  });

  button.addEventListener("blur", () => releaseTouchInputsForButton(button));
});

canvas.addEventListener("pointermove", (event) => {
  if (!isGameActive()) return;
  const bounds = canvas.getBoundingClientRect();
  player.x = Math.max(
    PLAYER_WIDTH / 2,
    Math.min(width - PLAYER_WIDTH / 2, ((event.clientX - bounds.left) / bounds.width) * width),
  );
});

enemies = [
  createEnemy(0, width * 0.66, 220),
  createEnemy(1, width * 0.79, 268),
  createEnemy(2, width * 0.91, 165),
];
collectibles = createCollectibleFormation();
renderScore();
renderRewardCount();
renderLives();
renderCoinCount();
renderActivePowerUps();
renderMissionObjectives();
renderTimer();
renderHealth();
setGameStatus("ready");
syncGameControls();
updateSoundButton();
drawBackground();
drawScene();
scheduleGameFrame();
