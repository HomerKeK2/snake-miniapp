const tg = window.Telegram.WebApp;
tg.expand();

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 15;
let score = 0;

let snake;
let food;
let dir;
let game;

function init() {
    snake = [{ x: 10 * box, y: 10 * box }];
    food = randomFood();
    dir = "RIGHT";
    score = 0;
    document.getElementById("score").innerText = score;
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
}

document.addEventListener("keydown", direction);

function direction(event) {
    if (event.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
    else if (event.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
    else if (event.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
    else if (event.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
}

canvas.addEventListener("touchstart", handleTouch);

let touchStartX = 0;
let touchStartY = 0;

function handleTouch(e) {
    const touch = e.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;

    canvas.addEventListener("touchend", handleTouchEnd, { once: true });
}

function handleTouchEnd(e) {
    const touch = e.changedTouches[0];
    let dx = touch.clientX - touchStartX;
    let dy = touch.clientY - touchStartY;

    if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && dir !== "LEFT") dir = "RIGHT";
        else if (dx < 0 && dir !== "RIGHT") dir = "LEFT";
    } else {
        if (dy > 0 && dir !== "UP") dir = "DOWN";
        else if (dy < 0 && dir !== "DOWN") dir = "UP";
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let s of snake) {
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(s.x, s.y, box, box);
    }

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (dir === "LEFT") headX -= box;
    if (dir === "RIGHT") headX += box;
    if (dir === "UP") headY -= box;
    if (dir === "DOWN") headY += box;

    if (headX === food.x && headY === food.y) {
        score++;
        document.getElementById("score").innerText = score;
        food = randomFood();
    } else {
        snake.pop();
    }

    let newHead = { x: headX, y: headY };

    if (
        headX < 0 || headY < 0 ||
        headX >= canvas.width || headY >= canvas.height ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        alert("Игра окончена!");
        return;
    }

    snake.unshift(newHead);
}

function collision(head, array) {
    return array.some(s => s.x === head.x && s.y === head.y);
}

function restart() {
    clearInterval(game);
    init();
    game = setInterval(draw, 120);
}

init();
game = setInterval(draw, 120);

if (tg.initDataUnsafe.user) {
    document.getElementById("user").innerText =
        "Игрок: " + tg.initDataUnsafe.user.first_name;
}
