const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set the internal resolution of the canvas
canvas.width = 800;
canvas.height = 600;

// Game constants
const paddleWidth = 15;
const paddleHeight = 100;
const ballSize = 15;

// Game state variables
let playerPaddle = createPlayerPaddle();
let aiPaddle = createAiPaddle();
let ball = createBall();

// Game Objects (Factories)
function createPlayerPaddle() {
  return {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0 // Direction of y-movement
  };
}

function createAiPaddle() {
  return {
    x: canvas.width - paddleWidth - 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0
  };
}

function createBall() {
  return {
    x: canvas.width / 2 - ballSize / 2,
    y: canvas.height / 2 - ballSize / 2,
    width: ballSize,
    height: ballSize,
    dx: 5, // Direction of x-movement
    dy: 5 // Direction of y-movement
  };
}

// Main Game Loop
function gameLoop() {
  // 1. Update game state
  update();

  // 2. Draw the game
  draw();

  // 3. Ask the browser to run this function again
  requestAnimationFrame(gameLoop);
}

function update() {
  moveBall();
  movePlayerPaddle();
}

function moveBall() {
  // Check for top/bottom wall collision
  if (ball.y + ball.dy < 0 || ball.y + ball.dy > canvas.height - ball.height) {
    ball.dy = -ball.dy; // Reverse the y-direction
  }

  ball.x += ball.dx;
  ball.y += ball.dy;
}

function movePlayerPaddle() {
  if (keys['ArrowUp']) {
    playerPaddle.y -= 5;
  }
  if (keys['ArrowDown']) {
    playerPaddle.y += 5;
  }

  // Prevent paddle from going off-screen
  if (playerPaddle.y < 0) {
    playerPaddle.y = 0;
  }
  if (playerPaddle.y + playerPaddle.height > canvas.height) {
    playerPaddle.y = canvas.height - playerPaddle.height;
  }
}

function draw() {
  // 1. Clear the entire canvas
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Draw the player paddle
  ctx.fillStyle = 'white';
  ctx.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);

  // 3. Draw the AI paddle
  ctx.fillRect(aiPaddle.x, aiPaddle.y, aiPaddle.width, aiPaddle.height);

  // 4. Draw the ball
  ctx.fillRect(ball.x, ball.y, ball.width, ball.height);
}

// Keyboard input
const keys = {};

document.addEventListener('keydown', (event) => {
  keys[event.key] = true; // Mark the key as pressed
});

document.addEventListener('keyup', (event) => {
  keys[event.key] = false; // Mark the key as released
});

// Start the game
requestAnimationFrame(gameLoop);
