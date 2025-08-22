const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const startButton = document.getElementById('startButton');
const scoreDisplay = document.getElementById('score');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0, dy = 0;
let score = 0;
let isGameOver = true;
let gameInterval;

// Membuat makanan di posisi acak
function createFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

// Menggambar ular dan makanan
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Menggambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Menggambar ular
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

// Memperbarui posisi ular
function update() {
    if (isGameOver) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Memeriksa tabrakan dengan batas atau diri sendiri
    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize || checkCollision(head)) {
        gameOver();
        return;
    }

    snake.unshift(head);

    // Memeriksa apakah ular makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop();
    }
}

// Memeriksa tabrakan dengan tubuh ular
function checkCollision(head) {
    return snake.some(segment => segment.x === head.x && segment.y === head.y);
}

// Mengubah arah ular
function changeDirection(event) {
    const keyPressed = event.key;
    const isChangingX = dx !== 0;
    const isChangingY = dy !== 0;

    switch (keyPressed) {
        case 'ArrowUp':
            if (!isChangingY) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (!isChangingY) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (!isChangingX) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (!isChangingX) { dx = 1; dy = 0; }
            break;
    }
}

// Fungsi game over
function gameOver() {
    isGameOver = true;
    clearInterval(gameInterval);
    alert('Game Over! Skor Anda: ' + score);
    startButton.textContent = 'Mulai Lagi';
}

// Memulai game
function startGame() {
    isGameOver = false;
    snake = [{ x: 10, y: 10 }];
    dx = 0; dy = 0;
    score = 0;
    scoreDisplay.textContent = score;
    createFood();
    startButton.textContent = 'Mulai Game';
    gameInterval = setInterval(() => {
        update();
        draw();
    }, 100);
}

startButton.addEventListener('click', startGame);
document.addEventListener('keydown', changeDirection);

// Inisialisasi awal
draw();