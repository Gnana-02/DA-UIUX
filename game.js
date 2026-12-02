const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const scoreElement = document.querySelector("#score");
const overlay = document.querySelector("#game-overlay");
const overlayKicker = document.querySelector("#overlay-kicker");
const overlayTitle = document.querySelector("#overlay-title");
const overlayCopy = document.querySelector("#overlay-copy");
const playButton = document.querySelector("#play-button");
const buttonLabel = document.querySelector("#button-label");

const width = canvas.width;
const height = canvas.height;
const keys = new Set();
const stars = Array.from({ length: 95 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: Math.random() * 1.5 + 0.35,
  alpha: Math.random() * 0.65 + 0.15,
}));

const player = {
  x: width / 2,
  y: height - 58,
  radius: 15,
  speed: 370,
};

let asteroids = [];
let score = 0;
let elapsed = 0;
let spawnTimer = 0;
let lastFrame = 0;
let gameState = "ready";

function drawBackground() {
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#11152a");
  gradient.addColorStop(1, "#090d1b");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  stars.forEach((star) => {
    context.globalAlpha = star.alpha;
    context.fillStyle = "#d9ddff";
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  context.globalAlpha = 1;

  context.strokeStyle = "rgba(156, 164, 220, 0.07)";
  context.lineWidth = 1;
  for (let y = 44; y < height; y += 44) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
}

function drawShip() {
  context.save();
  context.translate(player.x, player.y);
  context.shadowColor = "rgba(164, 139, 250, 0.75)";
  context.shadowBlur = 18;

  context.fillStyle = "#bcaaff";
  context.beginPath();
  context.moveTo(0, -19);
  context.lineTo(15, 15);
  context.lineTo(0, 9);
  context.lineTo(-15, 15);
  context.closePath();
  context.fill();

  context.shadowBlur = 0;
  context.fillStyle = "#f4efff";
  context.beginPath();
  context.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#6be1e6";
  context.beginPath();
  context.moveTo(-5, 15);
  context.lineTo(0, 24 + Math.random() * 5);
  context.lineTo(5, 15);
  context.closePath();
  context.fill();
  context.restore();
}

function drawAsteroid(asteroid) {
  context.save();
  context.translate(asteroid.x, asteroid.y);
  context.rotate(asteroid.rotation);
  context.fillStyle = "#777b94";
  context.strokeStyle = "#afb2c8";
  context.lineWidth = 2;
  context.beginPath();
  asteroid.points.forEach((point, index) => {
    const angle = (index / asteroid.points.length) * Math.PI * 2;
    const x = Math.cos(angle) * asteroid.radius * point;
    const y = Math.sin(angle) * asteroid.radius * point;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.closePath();
  context.fill();
  context.stroke();

  context.fillStyle = "rgba(35, 39, 58, 0.45)";
  context.beginPath();
  context.arc(-asteroid.radius * 0.25, -asteroid.radius * 0.12, asteroid.radius * 0.18, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawScene() {
  drawBackground();
  asteroids.forEach(drawAsteroid);
  drawShip();
}

function createAsteroid() {
  const radius = 15 + Math.random() * 16;
  const pointCount = 8;
  return {
    x: radius + Math.random() * (width - radius * 2),
    y: -radius,
    radius,
    speed: 145 + Math.random() * 100 + Math.min(score * 0.45, 170),
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 2.2,
    points: Array.from({ length: pointCount }, () => 0.76 + Math.random() * 0.42),
  };
}

function update(delta) {
  elapsed += delta;
  score = Math.floor(elapsed * 10);
  scoreElement.textContent = String(score).padStart(4, "0");

  let direction = 0;
  if (keys.has("ArrowLeft") || keys.has("a")) direction -= 1;
  if (keys.has("ArrowRight") || keys.has("d")) direction += 1;
  player.x = Math.max(player.radius, Math.min(width - player.radius, player.x + direction * player.speed * delta));

  spawnTimer -= delta;
  if (spawnTimer <= 0) {
    asteroids.push(createAsteroid());
    spawnTimer = Math.max(0.27, 0.88 - elapsed * 0.008) * (0.72 + Math.random() * 0.56);
  }

  for (const asteroid of asteroids) {
    asteroid.y += asteroid.speed * delta;
    asteroid.rotation += asteroid.spin * delta;
    const dx = asteroid.x - player.x;
    const dy = asteroid.y - player.y;
    if (Math.hypot(dx, dy) < asteroid.radius + player.radius * 0.72) {
      endGame();
      return;
    }
  }

  asteroids = asteroids.filter((asteroid) => asteroid.y < height + asteroid.radius);
}

function frame(timestamp) {
  if (gameState !== "playing") return;
  const delta = Math.min((timestamp - lastFrame) / 1000, 0.033);
  lastFrame = timestamp;
  update(delta);
  drawScene();
  if (gameState === "playing") requestAnimationFrame(frame);
}

function startGame() {
  keys.clear();
  asteroids = [];
  score = 0;
  elapsed = 0;
  spawnTimer = 0.65;
  player.x = width / 2;
  scoreElement.textContent = "0000";
  gameState = "playing";
  overlay.classList.add("is-hidden");
  lastFrame = performance.now();
  drawScene();
  requestAnimationFrame(frame);
}

function endGame() {
  gameState = "over";
  overlay.classList.remove("is-hidden");
  overlayKicker.textContent = "FLIGHT COMPLETE";
  overlayTitle.innerHTML = `You scored ${score}<br />points.`;
  overlayCopy.textContent = "The asteroid field got you. Ready for another run?";
  buttonLabel.textContent = "Play again";
  drawScene();
}

playButton.addEventListener("click", startGame);

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowleft", "arrowright", "a", "d"].includes(key)) {
    event.preventDefault();
    keys.add(key);
  }
  if (key === " " && gameState !== "playing") {
    event.preventDefault();
    startGame();
  }
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});

window.addEventListener("blur", () => keys.clear());

canvas.addEventListener("pointermove", (event) => {
  if (gameState !== "playing") return;
  const bounds = canvas.getBoundingClientRect();
  player.x = Math.max(
    player.radius,
    Math.min(width - player.radius, ((event.clientX - bounds.left) / bounds.width) * width),
  );
});

drawScene();
