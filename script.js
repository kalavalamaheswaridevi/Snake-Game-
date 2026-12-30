
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const box = 20;
const total = canvas.width / box;

let snake;
let food;
let dx;
let dy;
let score;
let gameOver;
let gameLoop;
let nextDirection;

function startGame() {
    snake = [
        {x: 8, y: 10},
        {x: 7, y: 10},
        {x: 6, y: 10}
    ];

    score = 0;
    dx = 1;
    dy = 0;
    nextDirection = "RIGHT";
    gameOver = false;

    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "";

    placeFood();

    clearInterval(gameLoop);
    gameLoop = setInterval(update, 110);

    draw();
}

function placeFood() {
    do {
        food = {
            x: Math.floor(Math.random() * total),
            y: Math.floor(Math.random() * total)
        };
    } while (
        snake.some(part =>
            part.x === food.x && part.y === food.y
        )
    );
}

function changeDirection(direction) {
    if (gameOver) return;

    if (direction === "UP" && dy !== 1)
        nextDirection = "UP";

    else if (direction === "DOWN" && dy !== -1)
        nextDirection = "DOWN";

    else if (direction === "LEFT" && dx !== 1)
        nextDirection = "LEFT";

    else if (direction === "RIGHT" && dx !== -1)
        nextDirection = "RIGHT";
}

document.addEventListener("keydown", function(e) {
    const keys = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT"
    };

    if (keys[e.key]) {
        e.preventDefault();
        changeDirection(keys[e.key]);
    }
});

function update() {
    if (gameOver) return;

    if (nextDirection === "UP") {
        dx = 0; dy = -1;
    }
    if (nextDirection === "DOWN") {
        dx = 0; dy = 1;
    }
    if (nextDirection === "LEFT") {
        dx = -1; dy = 0;
    }
    if (nextDirection === "RIGHT") {
        dx = 1; dy = 0;
    }

    let head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    const eating =
        head.x === food.x && head.y === food.y;

    if (
        head.x < 0 || head.x >= total ||
        head.y < 0 || head.y >= total
    ) {
        endGame();
        return;
    }

    const body = eating ? snake : snake.slice(0, -1);

    if (body.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eating) {
        score += 10;
        document.getElementById("score").textContent = score;
        placeFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    ctx.fillStyle = "#080f19";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4757";
    ctx.shadowColor = "#ff4757";
    ctx.shadowBlur = 12;

    ctx.fillRect(
        food.x * box + 3,
        food.y * box + 3,
        box - 6,
        box - 6
    );

    ctx.shadowBlur = 0;

    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0
            ? "#00ff99"
            : "#00bb77";

        ctx.fillRect(
            part.x * box + 1,
            part.y * box + 1,
            box - 2,
            box - 2
        );
    });
}

function endGame() {
    gameOver = true;
    clearInterval(gameLoop);

    document.getElementById("message").textContent =
        "GAME OVER! Your Score: " + score;
}

startGame();
