const test = require("node:test");
const assert = require("node:assert/strict");

const {
  createInitialState,
  movePaddle,
  updateGame,
  GAME_WIDTH,
  GAME_HEIGHT,
} = require("../src/game.js");

test("createInitialState sets up a ready breakout game", () => {
  const state = createInitialState();

  assert.equal(state.status, "ready");
  assert.equal(state.score, 0);
  assert.equal(state.bricks.length, 18);
  assert.equal(state.bricks.every((brick) => brick.active), true);
});

test("movePaddle keeps the paddle inside the canvas", () => {
  const state = createInitialState();

  state.paddle.x = 4;
  movePaddle(state, -1, 1);
  assert.equal(state.paddle.x, 0);

  state.paddle.x = GAME_WIDTH - state.paddle.width - 4;
  movePaddle(state, 1, 1);
  assert.equal(state.paddle.x, GAME_WIDTH - state.paddle.width);
});

test("updateGame bounces the ball off a side wall", () => {
  const state = createInitialState();

  state.status = "playing";
  state.ball.x = state.ball.radius + 1;
  state.ball.y = GAME_HEIGHT / 2;
  state.ball.vx = -160;
  state.ball.vy = -120;

  updateGame(state, 1 / 30, { left: false, right: false });

  assert.equal(state.ball.x, state.ball.radius);
  assert.ok(state.ball.vx > 0);
});

test("updateGame bounces the ball off the top wall", () => {
  const state = createInitialState();

  state.status = "playing";
  state.ball.x = GAME_WIDTH / 2;
  state.ball.y = state.ball.radius + 1;
  state.ball.vx = 80;
  state.ball.vy = -180;

  updateGame(state, 1 / 30, { left: false, right: false });

  assert.equal(state.ball.y, state.ball.radius);
  assert.ok(state.ball.vy > 0);
});

test("updateGame bounces the ball off the paddle", () => {
  const state = createInitialState();

  state.status = "playing";
  state.ball.x = state.paddle.x + state.paddle.width / 2;
  state.ball.y = state.paddle.y - state.ball.radius - 1;
  state.ball.vx = 0;
  state.ball.vy = 180;

  updateGame(state, 1 / 60, { left: false, right: false });

  assert.equal(state.ball.y, state.paddle.y - state.ball.radius);
  assert.ok(state.ball.vy < 0);
});

test("updateGame removes a brick and increases the score", () => {
  const state = createInitialState();
  const brick = state.bricks[0];

  state.status = "playing";
  state.ball.x = brick.x + brick.width / 2;
  state.ball.y = brick.y + brick.height / 2;
  state.ball.vx = 0;
  state.ball.vy = -140;

  updateGame(state, 1 / 60, { left: false, right: false });

  assert.equal(brick.active, false);
  assert.equal(state.score, 10);
});

test("updateGame marks the game cleared when the last brick is removed", () => {
  const state = createInitialState();
  const lastBrick = state.bricks[0];

  state.status = "playing";
  for (const brick of state.bricks) {
    brick.active = false;
  }
  lastBrick.active = true;
  state.ball.x = lastBrick.x + lastBrick.width / 2;
  state.ball.y = lastBrick.y + lastBrick.height / 2;
  state.ball.vx = 0;
  state.ball.vy = -140;

  updateGame(state, 1 / 60, { left: false, right: false });

  assert.equal(lastBrick.active, false);
  assert.equal(state.status, "cleared");
});

test("updateGame marks game over when the ball falls below the canvas", () => {
  const state = createInitialState();

  state.status = "playing";
  state.ball.y = GAME_HEIGHT + state.ball.radius + 1;

  updateGame(state, 1 / 60, { left: false, right: false });

  assert.equal(state.status, "gameOver");
});
