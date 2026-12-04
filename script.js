const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set the internal resolution of the canvas
canvas.width = 800;
canvas.height = 600;

// Main Game Loop
function gameLoop() {
  // 1. Update game state (we'll add this later)
  update();

  // 2. Draw the game
  draw();

  // 3. Ask the browser to run this function again
  requestAnimationFrame(gameLoop);
}

function update() {
  // This function will move the ball and paddles
}

function draw() {
  // This function will clear the screen and draw everything
}

// Start the game
requestAnimationFrame(gameLoop);
