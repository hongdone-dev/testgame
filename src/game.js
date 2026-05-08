const GAME_WIDTH = 720;
const GAME_HEIGHT = 480;
const BRICK_ROWS = 3;
const BRICK_COLUMNS = 6;
const BRICK_WIDTH = 96;
const BRICK_HEIGHT = 28;
const BRICK_GAP = 12;
const BRICK_TOP = 68;
const BRICK_LEFT = 42;
const BRICK_LABELS = ["HTML", "CSS", "JS", "Codex", "gstack", "Superpowers"];
const BRICK_COLORS = ["#e8a336", "#d84f3f", "#2f6f9f", "#1f7a5c", "#7257a8", "#cc7a38"];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function createBricks() {
  const bricks = [];

  for (let row = 0; row < BRICK_ROWS; row += 1) {
    for (let column = 0; column < BRICK_COLUMNS; column += 1) {
      bricks.push({
        x: BRICK_LEFT + column * (BRICK_WIDTH + BRICK_GAP),
        y: BRICK_TOP + row * (BRICK_HEIGHT + BRICK_GAP),
        width: BRICK_WIDTH,
        height: BRICK_HEIGHT,
        label: BRICK_LABELS[column],
        color: BRICK_COLORS[column],
        active: true,
      });
    }
  }

  return bricks;
}

function createInitialState() {
  return {
    status: "ready",
    score: 0,
    ball: {
      x: GAME_WIDTH / 2,
      y: GAME_HEIGHT - 92,
      radius: 8,
      vx: 170,
      vy: -210,
    },
    paddle: {
      x: GAME_WIDTH / 2 - 52,
      y: GAME_HEIGHT - 42,
      width: 104,
      height: 14,
      speed: 420,
    },
    bricks: createBricks(),
  };
}

function movePaddle(state, direction, deltaSeconds) {
  const paddle = state.paddle;
  const nextX = paddle.x + direction * paddle.speed * deltaSeconds;

  paddle.x = clamp(nextX, 0, GAME_WIDTH - paddle.width);
}

function circleIntersectsRect(circle, rect) {
  const closestX = clamp(circle.x, rect.x, rect.x + rect.width);
  const closestY = clamp(circle.y, rect.y, rect.y + rect.height);
  const distanceX = circle.x - closestX;
  const distanceY = circle.y - closestY;

  return distanceX * distanceX + distanceY * distanceY <= circle.radius * circle.radius;
}

function updateGame(state, deltaSeconds, input) {
  if (state.status !== "playing") {
    return state;
  }

  const safeDelta = Math.min(deltaSeconds, 1 / 30);
  const paddleDirection = Number(Boolean(input.right)) - Number(Boolean(input.left));

  if (state.ball.y - state.ball.radius > GAME_HEIGHT) {
    state.status = "gameOver";
    return state;
  }

  movePaddle(state, paddleDirection, safeDelta);

  const ball = state.ball;
  ball.x += ball.vx * safeDelta;
  ball.y += ball.vy * safeDelta;

  if (ball.x - ball.radius < 0) {
    ball.x = ball.radius;
    ball.vx = Math.abs(ball.vx);
  }

  if (ball.x + ball.radius > GAME_WIDTH) {
    ball.x = GAME_WIDTH - ball.radius;
    ball.vx = -Math.abs(ball.vx);
  }

  if (ball.y - ball.radius < 0) {
    ball.y = ball.radius;
    ball.vy = Math.abs(ball.vy);
  }

  if (ball.y - ball.radius > GAME_HEIGHT) {
    state.status = "gameOver";
    return state;
  }

  if (ball.vy > 0 && circleIntersectsRect(ball, state.paddle)) {
    const paddleCenter = state.paddle.x + state.paddle.width / 2;
    const hitOffset = (ball.x - paddleCenter) / (state.paddle.width / 2);

    ball.y = state.paddle.y - ball.radius;
    ball.vy = -Math.abs(ball.vy);
    ball.vx = clamp(ball.vx + hitOffset * 120, -280, 280);
  }

  for (const brick of state.bricks) {
    if (!brick.active || !circleIntersectsRect(ball, brick)) {
      continue;
    }

    brick.active = false;
    state.score += 10;
    ball.vy *= -1;
    break;
  }

  if (state.bricks.every((brick) => !brick.active)) {
    state.status = "cleared";
  }

  return state;
}

function fillRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function drawGame(ctx, state) {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = "#19231f";
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = "rgba(255, 250, 241, 0.07)";
  for (let x = 0; x < GAME_WIDTH; x += 36) {
    ctx.fillRect(x, 0, 1, GAME_HEIGHT);
  }

  ctx.font = "700 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (const brick of state.bricks) {
    if (!brick.active) {
      continue;
    }

    ctx.fillStyle = brick.color;
    fillRoundedRect(ctx, brick.x, brick.y, brick.width, brick.height, 6);
    ctx.fillStyle = "#fffaf1";
    ctx.fillText(brick.label, brick.x + brick.width / 2, brick.y + brick.height / 2);
  }

  ctx.fillStyle = "#fffaf1";
  fillRoundedRect(ctx, state.paddle.x, state.paddle.y, state.paddle.width, state.paddle.height, 7);

  ctx.beginPath();
  ctx.arc(state.ball.x, state.ball.y, state.ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#f4d35e";
  ctx.fill();

  drawOverlay(ctx, state);
}

function drawOverlay(ctx, state) {
  if (state.status === "playing") {
    return;
  }

  const titleByStatus = {
    ready: "Ready",
    gameOver: "Game Over",
    cleared: "Cleared",
  };

  ctx.fillStyle = "rgba(25, 35, 31, 0.72)";
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.fillStyle = "#fffaf1";
  ctx.font = "800 42px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(titleByStatus[state.status] || "Ready", GAME_WIDTH / 2, GAME_HEIGHT / 2 - 18);
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText(`Score ${state.score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 28);
}

function bootstrapBrowserGame() {
  const canvas = document.getElementById("game-canvas");
  const scoreElement = document.getElementById("score");
  const statusElement = document.getElementById("status");
  const restartButton = document.getElementById("restart-button");

  if (!canvas || !scoreElement || !statusElement || !restartButton) {
    document.body.textContent = "Game markup is missing.";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    document.body.textContent = "Canvas is not available.";
    return;
  }

  let state = createInitialState();
  let previousTime = 0;
  const input = { left: false, right: false };

  function startGame() {
    state = createInitialState();
    state.status = "playing";
    restartButton.textContent = "Restart";
  }

  function syncHud() {
    scoreElement.textContent = String(state.score);
    statusElement.textContent = {
      ready: "Ready",
      playing: "Playing",
      gameOver: "Game Over",
      cleared: "Cleared",
    }[state.status];

    if (state.status === "gameOver" || state.status === "cleared") {
      restartButton.textContent = "Restart";
    }
  }

  restartButton.addEventListener("click", startGame);

  window.addEventListener("keydown", (event) => {
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
      input.left = true;
      event.preventDefault();
    }

    if (event.code === "ArrowRight" || event.code === "KeyD") {
      input.right = true;
      event.preventDefault();
    }

    if (event.code === "Space" && state.status !== "playing") {
      startGame();
      event.preventDefault();
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
      input.left = false;
    }

    if (event.code === "ArrowRight" || event.code === "KeyD") {
      input.right = false;
    }
  });

  function loop(timestamp) {
    if (!previousTime) {
      previousTime = timestamp;
    }

    const deltaSeconds = (timestamp - previousTime) / 1000;
    previousTime = timestamp;

    updateGame(state, deltaSeconds, input);
    drawGame(ctx, state);
    syncHud();
    window.requestAnimationFrame(loop);
  }

  drawGame(ctx, state);
  syncHud();
  window.requestAnimationFrame(loop);
}

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", bootstrapBrowserGame);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    createInitialState,
    movePaddle,
    updateGame,
    circleIntersectsRect,
    GAME_WIDTH,
    GAME_HEIGHT,
  };
}
