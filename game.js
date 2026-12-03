const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d", { alpha: false });
const canvasWrap = document.querySelector(".canvas-wrap");
const scoreElement = document.querySelector("#score");
const healthMeter = document.querySelector("#health-meter");
const healthFill = document.querySelector("#health-fill");
const healthValueElement = document.querySelector("#health-value");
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
const finalScoreElement = document.querySelector("#final-score");
const finalLevelElement = document.querySelector("#final-level");
const survivalObjective = document.querySelector("#objective-survival");
const survivalProgress = document.querySelector("#objective-survival-progress");
const scoreObjective = document.querySelector("#objective-score");
const scoreProgress = document.querySelector("#objective-score-progress");
const collectObjective = document.querySelector("#objective-collect");
const collectProgress = document.querySelector("#objective-collect-progress");
const touchControlButtons = [...document.querySelectorAll(".touch-key")];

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
const DAMAGE_COOLDOWN = 1.25;
const LEVEL_SCORE_STEP = 250;
const OBJECTIVE_SURVIVAL_SECONDS = 30;
const OBJECTIVE_SCORE = 500;
const OBJECTIVE_COLLECTIBLES = 3;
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
const COLLECTIBLE_CONFIGS = {
  coin: { value: 25, color: "#ffd166", glow: "rgba(255, 202, 92, 0.8)" },
  star: { value: 50, color: "#8de8f5", glow: "rgba(99, 224, 245, 0.8)" },
  bonus: { value: 100, color: "#d8a2ff", glow: "rgba(193, 124, 255, 0.85)" },
};
const ENEMY_VARIANTS = [
  { body: "#e96b91", light: "#ffd1df", glow: "rgba(255, 91, 143, 0.72)", cockpit: "#29233f" },
  { body: "#43c9cf", light: "#bafff4", glow: "rgba(63, 225, 219, 0.68)", cockpit: "#173849" },
  { body: "#9275e8", light: "#e0d2ff", glow: "rgba(163, 123, 255, 0.7)", cockpit: "#282447" },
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
};
const playerAnimations = {
  idle: [createPlayerSprite()],
  walking: Array.from({ length: 6 }, (_, index) =>
    createPlayerSprite(Math.sin((index / 6) * Math.PI * 2) * 0.32),
  ),
  running: Array.from({ length: 6 }, (_, index) =>
    createPlayerSprite(Math.sin((index / 6) * Math.PI * 2) * 0.58),
  ),
};
const enemySprites = ENEMY_VARIANTS.map((_, index) => createEnemySprite(index));

let asteroids = [];
let enemies = [];
let collectibles = [];
const particles = [];
const shockwaves = [];
let score = 0;
let collectibleScore = 0;
let rewardsCollected = 0;
let health = PLAYER_MAX_HEALTH;
let currentLevel = 1;
let elapsed = 0;
let animationTime = 0;
let invulnerabilityTime = 0;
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
  sky.addColorStop(0, "#07172b");
  sky.addColorStop(0.52, "#123847");
  sky.addColorStop(1, "#1a3540");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const horizonGlow = context.createRadialGradient(400, 340, 12, 400, 340, 430);
  horizonGlow.addColorStop(0, "rgba(91, 231, 195, 0.2)");
  horizonGlow.addColorStop(1, "rgba(91, 231, 195, 0)");
  context.fillStyle = horizonGlow;
  context.fillRect(0, 70, width, 390);

  context.save();
  context.globalAlpha = 0.22;
  context.fillStyle = "#56d9c2";
  context.beginPath();
  context.moveTo(0, 143);
  context.bezierCurveTo(170, 96, 238, 173, 395, 132);
  context.bezierCurveTo(558, 89, 675, 105, 800, 67);
  context.lineTo(800, 106);
  context.bezierCurveTo(658, 145, 552, 128, 397, 172);
  context.bezierCurveTo(228, 219, 152, 144, 0, 186);
  context.closePath();
  context.fill();
  context.restore();

  context.save();
  context.strokeStyle = "rgba(128, 239, 211, 0.35)";
  context.lineWidth = 3;
  context.beginPath();
  context.ellipse(652, 104, 67, 19, -0.22, 0, Math.PI * 2);
  context.stroke();
  context.shadowColor = "#79e7d0";
  context.shadowBlur = 26;
  const planet = context.createRadialGradient(638, 91, 4, 650, 104, 43);
  planet.addColorStop(0, "#e1ffe8");
  planet.addColorStop(0.28, "#9ce5c9");
  planet.addColorStop(1, "#3d8f9b");
  context.fillStyle = planet;
  context.beginPath();
  context.arc(650, 104, 33, 0, Math.PI * 2);
  context.fill();
  context.restore();

  stars.forEach((star) => {
    context.globalAlpha = star.alpha;
    context.fillStyle = "#d5fff0";
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;

  context.fillStyle = "#102936";
  context.beginPath();
  context.moveTo(0, 336);
  context.lineTo(72, 282);
  context.lineTo(146, 320);
  context.lineTo(231, 258);
  context.lineTo(320, 318);
  context.lineTo(407, 270);
  context.lineTo(501, 322);
  context.lineTo(603, 250);
  context.lineTo(696, 312);
  context.lineTo(766, 274);
  context.lineTo(800, 295);
  context.lineTo(800, 408);
  context.lineTo(0, 408);
  context.closePath();
  context.fill();

  context.fillStyle = "#153744";
  context.beginPath();
  context.moveTo(0, 363);
  context.lineTo(83, 329);
  context.lineTo(171, 356);
  context.lineTo(263, 307);
  context.lineTo(350, 359);
  context.lineTo(448, 319);
  context.lineTo(547, 365);
  context.lineTo(645, 313);
  context.lineTo(735, 357);
  context.lineTo(800, 329);
  context.lineTo(800, 416);
  context.lineTo(0, 416);
  context.closePath();
  context.fill();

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
    context.strokeStyle = "rgba(203, 255, 242, 0.68)";
    context.lineWidth = 1;
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = "rgba(225, 255, 239, 0.46)";
    context.beginPath();
    context.moveTo(x, baseY - crystalHeight);
    context.lineTo(x + 1, baseY - crystalHeight * 0.18);
    context.lineTo(x - 9, baseY - crystalHeight * 0.62);
    context.closePath();
    context.fill();
    context.restore();
  };
  [
    [35, 389, 82, "#397c88"],
    [76, 388, 52, "#56b9a2"],
    [736, 384, 95, "#397c88"],
    [777, 391, 58, "#56b9a2"],
    [194, 395, 32, "#347b78"],
    [613, 395, 40, "#347b78"],
  ].forEach(([x, baseY, crystalHeight, color]) => drawCrystal(x, baseY, crystalHeight, color));

  const drawPlatform = (x, y, platformWidth, platformHeight) => {
    context.save();
    context.shadowColor = "rgba(73, 226, 198, 0.58)";
    context.shadowBlur = 12;
    const stone = context.createLinearGradient(x, y, x, y + platformHeight);
    stone.addColorStop(0, "#547c7c");
    stone.addColorStop(1, "#213f4b");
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
    context.strokeStyle = "#8cebd0";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + 7, y + 3);
    context.lineTo(x + platformWidth - 8, y + 3);
    context.stroke();
    context.fillStyle = "rgba(148, 255, 222, 0.54)";
    for (let studX = x + 17; studX < x + platformWidth - 12; studX += 27) {
      context.fillRect(studX, y + 8, 3, 2);
    }
    context.strokeStyle = "rgba(125, 211, 190, 0.26)";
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

  const terrain = context.createLinearGradient(0, 377, 0, height);
  terrain.addColorStop(0, "#355b57");
  terrain.addColorStop(0.22, "#1d4648");
  terrain.addColorStop(1, "#0b202f");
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
  context.strokeStyle = "rgba(131, 244, 202, 0.7)";
  context.shadowColor = "#58e4bd";
  context.shadowBlur = 10;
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
  context.strokeStyle = "rgba(38, 163, 145, 0.66)";
  context.lineWidth = 8;
  context.beginPath();
  context.moveTo(126, 500);
  context.bezierCurveTo(176, 464, 152, 441, 225, 407);
  context.moveTo(518, 500);
  context.bezierCurveTo(479, 461, 541, 444, 507, 398);
  context.moveTo(708, 500);
  context.bezierCurveTo(673, 462, 715, 432, 685, 397);
  context.stroke();
  context.strokeStyle = "rgba(154, 255, 213, 0.76)";
  context.lineWidth = 2;
  context.stroke();
  context.restore();

  context.save();
  context.strokeStyle = "rgba(10, 28, 38, 0.72)";
  context.lineWidth = 4;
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
  context.shadowColor = "#83f2ca";
  context.shadowBlur = 9;
  context.fillStyle = "#9cffe0";
  [[42, 390], [216, 394], [587, 386], [755, 391]].forEach(([x, y]) => {
    context.beginPath();
    context.ellipse(x, y, 3, 2, 0, 0, Math.PI * 2);
    context.fill();
  });
  context.restore();

  context.save();
  context.fillStyle = "rgba(7, 21, 33, 0.68)";
  context.fillRect(19, 17, 154, 25);
  context.strokeStyle = "rgba(125, 235, 201, 0.42)";
  context.strokeRect(19.5, 17.5, 153, 24);
  context.fillStyle = "#a9f4d8";
  context.font = "500 10px monospace";
  context.letterSpacing = "1px";
  context.fillText("SECTOR 03  /  CRYSTAL WILDS", 28, 33);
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
  if (invulnerabilityTime > 0 && Math.floor(animationTime * 12) % 2 === 0) return;
  const frames = playerAnimations[player.animationState];
  const framesPerSecond = player.animationState === "running" ? 14 : 9;
  const frameIndex = Math.floor(animationTime * framesPerSecond) % frames.length;
  const bob = getPlayerBob();
  context.save();
  context.fillStyle = "rgba(5, 9, 24, 0.38)";
  context.beginPath();
  context.ellipse(player.x, player.y + PLAYER_HEIGHT / 2 - 3, PLAYER_WIDTH * 0.38, 4, 0, 0, Math.PI * 2);
  context.fill();
  context.drawImage(
    frames[frameIndex],
    player.x - PLAYER_WIDTH / 2,
    player.y - PLAYER_HEIGHT / 2 + bob,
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

function getEnemyBounds(enemy) {
  const hitboxWidth = enemy.width * 0.76;
  const hitboxHeight = enemy.height * 0.76;
  return {
    left: enemy.x - hitboxWidth / 2,
    right: enemy.x + hitboxWidth / 2,
    top: enemy.y - hitboxHeight / 2,
    bottom: enemy.y + hitboxHeight / 2,
  };
}

function circleOverlapsRectangle(circle, rectangle) {
  const closestX = Math.max(rectangle.left, Math.min(circle.x, rectangle.right));
  const closestY = Math.max(rectangle.top, Math.min(circle.y, rectangle.bottom));
  const distanceX = circle.x - closestX;
  const distanceY = circle.y - closestY;
  return distanceX * distanceX + distanceY * distanceY < circle.radius * circle.radius;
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
  context.save();
  context.translate(enemy.x, enemy.y);
  context.rotate(Math.sin(animationTime * 2.4 + enemy.phase) * 0.06);
  const pulse = 0.96 + Math.sin(animationTime * 6 + enemy.phase) * 0.04;
  context.scale(pulse, 1 / pulse);
  context.drawImage(
    enemySprites[enemy.type],
    -enemy.width / 2,
    -enemy.height / 2,
    enemy.width,
    enemy.height,
  );
  context.restore();
}

function drawScene() {
  context.drawImage(backgroundCanvas, 0, 0);
  for (const asteroid of asteroids) drawAsteroid(asteroid);
  for (const enemy of enemies) drawEnemy(enemy);
  for (const collectible of collectibles) drawCollectible(collectible);
  drawEffects();
  drawPlayer();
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

  if (collectible.type === "coin") {
    const coin = context.createLinearGradient(-11, -11, 11, 11);
    coin.addColorStop(0, "#fff2a8");
    coin.addColorStop(0.5, config.color);
    coin.addColorStop(1, "#e99b38");
    context.fillStyle = coin;
    context.beginPath();
    context.arc(0, 0, 11, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.strokeStyle = "#fff4d6";
    context.beginPath();
    context.arc(0, 0, 6, 0, Math.PI * 2);
    context.stroke();
    context.fillRect(-1, -5, 2, 10);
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
  return {
    type,
    x,
    y,
    width: 56,
    height: 46,
    velocityX: horizontalDirection * (45 + Math.random() * 55),
    velocityY: verticalDirection * (35 + Math.random() * 45),
    phase: Math.random() * Math.PI * 2,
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
  const size = type === "star" ? 26 : 22;
  return {
    type,
    x,
    y,
    width: size,
    height: type === "bonus" ? 25 : size,
    value: COLLECTIBLE_CONFIGS[type].value,
    phase: Math.random() * Math.PI * 2,
  };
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

function renderScore() {
  score = Math.floor(elapsed * 10) + collectibleScore;
  const formattedScore = String(score).padStart(4, "0");
  if (scoreElement.textContent !== formattedScore) scoreElement.textContent = formattedScore;
  const previousLevel = currentLevel;
  const nextLevel = Math.floor(score / LEVEL_SCORE_STEP) + 1;
  if (nextLevel > currentLevel && gameState === "playing") playSound("level");
  currentLevel = nextLevel;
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
  const survived = elapsed >= OBJECTIVE_SURVIVAL_SECONDS;
  const reachedScore = score >= OBJECTIVE_SCORE;
  const collectedRewards = rewardsCollected >= OBJECTIVE_COLLECTIBLES;

  const survivalText = `${Math.min(Math.floor(elapsed), OBJECTIVE_SURVIVAL_SECONDS)} / ${OBJECTIVE_SURVIVAL_SECONDS} sec`;
  const scoreText = `${Math.min(score, OBJECTIVE_SCORE)} / ${OBJECTIVE_SCORE}`;
  const collectText = `${Math.min(rewardsCollected, OBJECTIVE_COLLECTIBLES)} / ${OBJECTIVE_COLLECTIBLES}`;
  if (survivalProgress.textContent !== survivalText) survivalProgress.textContent = survivalText;
  if (scoreProgress.textContent !== scoreText) scoreProgress.textContent = scoreText;
  if (collectProgress.textContent !== collectText) collectProgress.textContent = collectText;
  updateObjective(survivalObjective, survived);
  updateObjective(scoreObjective, reachedScore);
  updateObjective(collectObjective, collectedRewards);

  return survived && reachedScore && collectedRewards;
}

function renderHealth() {
  healthValueElement.textContent = `${health} / ${PLAYER_MAX_HEALTH}`;
  healthMeter.setAttribute("aria-valuenow", String(health));
  healthMeter.setAttribute("aria-valuetext", `${health} of ${PLAYER_MAX_HEALTH} health`);
  healthMeter.dataset.state = health === 1 ? "low" : "normal";
  healthFill.style.width = `${(health / PLAYER_MAX_HEALTH) * 100}%`;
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
  gameStatusElement.textContent = state === "playing"
    ? "IN FLIGHT"
    : state === "paused"
      ? "PAUSED"
      : state === "over"
        ? "GAME OVER"
        : state === "won"
          ? "VICTORY"
          : "READY";
}

function syncGameControls() {
  const isReady = gameState === "ready";
  const isPaused = gameState === "paused";
  const isFinished = gameState === "over" || gameState === "won";
  pauseButton.disabled = isReady || isFinished;
  pauseButton.textContent = isPaused ? "Resume" : "Pause";
  pauseButton.setAttribute("aria-label", isPaused ? "Resume game" : "Pause game");
  restartButton.disabled = isReady;
  pauseBanner.classList.toggle("is-visible", isPaused);
  pauseBanner.setAttribute("aria-hidden", String(!isPaused));
}

function pressTouchControl(button, inputId) {
  if (gameState !== "playing" || activeTouchInputs.has(inputId)) return;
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
  if (gameState === "playing") {
    gameState = "paused";
    stopGameFrame();
    clearInput();
    stopMusic();
    setGameStatus("paused");
    syncGameControls();
  } else if (gameState === "paused") {
    gameState = "playing";
    clearInput();
    lastFrame = performance.now();
    setGameStatus("playing");
    syncGameControls();
    startMusic();
    drawScene();
    scheduleGameFrame();
  }
}

function damagePlayer() {
  if (gameState !== "playing" || invulnerabilityTime > 0) return;
  spawnParticles(player.x, player.y, "#ff91aa", 24, 220);
  spawnShockwave(player.x, player.y, "rgba(255, 133, 166, 0.9)", 96, 0.42);
  playCanvasEffect("is-hit");
  health = Math.max(0, health - 1);
  invulnerabilityTime = DAMAGE_COOLDOWN;
  playSound("collision");
  renderHealth();
  if (health === 0) endGame();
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
  if (sound === "jump") {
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
}

function update(delta) {
  elapsed += delta;
  invulnerabilityTime = Math.max(0, invulnerabilityTime - delta);
  renderScore();
  renderTimer();

  let directionX = 0;
  let directionY = 0;
  if (keys.has("arrowleft") || keys.has("a")) directionX -= 1;
  if (keys.has("arrowright") || keys.has("d")) directionX += 1;
  if (keys.has("arrowup") || keys.has("w")) directionY -= 1;
  if (keys.has("arrowdown") || keys.has("s")) directionY += 1;

  const movementLength = Math.hypot(directionX, directionY);
  const running = movementLength > 0 && keys.has("shift");
  player.animationState = movementLength === 0 ? "idle" : running ? "running" : "walking";
  if (movementLength > 0) {
    const movement = (player.speed * (running ? 1.45 : 1) * delta) / movementLength;
    player.x += directionX * movement;
    player.y += directionY * movement;
  }
  player.x = Math.max(PLAYER_WIDTH / 2, Math.min(width - PLAYER_WIDTH / 2, player.x));
  player.y = Math.max(PLAYER_HEIGHT / 2, Math.min(height - PLAYER_HEIGHT / 2, player.y));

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
      const type = COLLECTIBLE_TYPES[Math.floor(Math.random() * COLLECTIBLE_TYPES.length)];
      const margin = 30;
      collectibles.push(
        createCollectible(
          type,
          margin + Math.random() * (width - margin * 2),
          margin + Math.random() * (height - margin * 2),
        ),
      );
    }
    collectibleSpawnTimer = 2.4 + Math.random() * 1.2;
  }

  const playerBounds = getPlayerBounds();
  for (const enemy of enemies) {
    const enemyBounds = getEnemyBounds(enemy);
    if (rectanglesOverlap(playerBounds, enemyBounds)) {
      damagePlayer();
      if (gameState !== "playing") return;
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
      spawnParticles(collectible.x, collectible.y, collectibleConfig.color, 16, 150);
      spawnShockwave(collectible.x, collectible.y, collectibleConfig.glow, 52, 0.32);
      playCanvasEffect("is-collecting");
      playSound(collectible.type === "coin" ? "coin" : "collect");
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
      if (gameState !== "playing") return;
    }
  }

  asteroids = asteroids.filter((asteroid) => asteroid.y < height + asteroid.collisionRadius);
  if (renderMissionObjectives()) winGame();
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
  const delta = Math.min((timestamp - lastFrame) / 1000, 0.033);
  lastFrame = timestamp;
  if (gameState === "paused") return;
  animationTime += delta;
  if (gameState === "playing") updateEnemyPositions(delta);
  if (gameState === "playing") update(delta);
  updateEffects(delta);
  drawScene();
  if (gameState === "ready" || gameState === "playing" || particles.length || shockwaves.length) {
    scheduleGameFrame();
  }
}

function startGame() {
  clearInput();
  asteroids = [];
  enemies = createEnemyFormation();
  elapsed = 0;
  collectibleScore = 0;
  rewardsCollected = 0;
  currentLevel = 1;
  drawBackground();
  health = PLAYER_MAX_HEALTH;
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
  renderMissionObjectives();
  renderTimer();
  renderHealth();
  setGameStatus("playing");
  gameState = "playing";
  syncGameControls();
  overlay.classList.remove("is-game-over", "is-victory");
  gameOverStats.hidden = true;
  overlay.classList.add("is-hidden");
  lastFrame = performance.now();
  startMusic();
  drawScene();
  scheduleGameFrame();
}

function endGame() {
  gameState = "over";
  stopMusic();
  setGameStatus("over");
  syncGameControls();
  clearInput();
  player.animationState = "idle";
  invulnerabilityTime = 0;
  finalScoreElement.textContent = String(score).padStart(4, "0");
  finalLevelElement.textContent = String(currentLevel).padStart(2, "0");
  gameOverStats.hidden = false;
  overlay.classList.remove("is-victory");
  overlay.classList.add("is-game-over");
  overlay.classList.remove("is-hidden");
  overlayKicker.textContent = "RUN COMPLETE";
  overlayTitle.textContent = "Game over";
  overlayCopy.textContent = "Your hull is depleted. Ready for another flight?";
  buttonLabel.textContent = "Restart run";
  drawScene();
}

function winGame() {
  gameState = "won";
  stopMusic();
  playSound("victory");
  setGameStatus("won");
  syncGameControls();
  clearInput();
  player.animationState = "idle";
  finalScoreElement.textContent = String(score).padStart(4, "0");
  finalLevelElement.textContent = String(currentLevel).padStart(2, "0");
  gameOverStats.hidden = false;
  overlay.classList.remove("is-game-over");
  overlay.classList.add("is-victory");
  overlay.classList.remove("is-hidden");
  overlayKicker.textContent = "MISSION ACCOMPLISHED";
  overlayTitle.textContent = "Starfall Ace";
  overlayCopy.textContent = "Every objective complete. The stars are yours.";
  buttonLabel.textContent = "Play again";
  drawScene();
}

playButton.addEventListener("click", startGame);
pauseButton.addEventListener("click", togglePause);
restartButton.addEventListener("click", startGame);

soundToggleButton.addEventListener("click", () => {
  isMuted = !isMuted;
  updateSoundButton();
  if (!isMuted && gameState === "playing") startMusic();
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const wasPressed = keys.has(key);
  if ((key === "p" || key === "escape") && ["playing", "paused"].includes(gameState)) {
    event.preventDefault();
    if (!event.repeat) togglePause();
    return;
  }
  if (key === " " && gameState === "paused") {
    event.preventDefault();
    if (!event.repeat) togglePause();
    return;
  }
  if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d", "shift"].includes(key)) {
    event.preventDefault();
    if (gameState !== "paused") {
      keys.add(key);
      keyboardKeys.add(key);
      if (!wasPressed && ["arrowup", "w"].includes(key) && gameState === "playing") playSound("jump");
    }
  }
  if (key === " " && ["ready", "over", "won"].includes(gameState)) {
    event.preventDefault();
    startGame();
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
  if (gameState !== "playing") return;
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
renderMissionObjectives();
renderTimer();
renderHealth();
setGameStatus("ready");
syncGameControls();
updateSoundButton();
drawBackground();
drawScene();
scheduleGameFrame();
