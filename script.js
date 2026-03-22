document.addEventListener("DOMContentLoaded", () => {
    const retryBtn = document.getElementById("retry-btn");
    const statusMsg = document.getElementById("status-message");
    const timerDisplay = document.getElementById("timer");
    
    let countdownValue = 30;
    let timerInterval;

    function startTimer() {
        clearInterval(timerInterval);
        countdownValue = 30;
        timerDisplay.innerText = countdownValue;
        
        timerInterval = setInterval(() => {
            countdownValue--;
            timerDisplay.innerText = countdownValue;
            
            if (countdownValue <= 0) {
                clearInterval(timerInterval);
                triggerRetry();
            }
        }, 1000);
    }

    function triggerRetry() {
        clearInterval(timerInterval);
        retryBtn.disabled = true;
        retryBtn.innerText = "連線中...";
        statusMsg.innerText = "";

        setTimeout(() => {
            retryBtn.disabled = false;
            retryBtn.innerText = "重新連線";
            statusMsg.innerText = "連線失敗，請繼續等待或遊玩小遊戲。";
            startTimer();
        }, 2500);
    }

    retryBtn.addEventListener("click", triggerRetry);
    startTimer();

    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const scoreDisplay = document.querySelector("#score-board span");

    const gridSize = 20;
    const tileCountX = canvas.width / gridSize;
    const tileCountY = canvas.height / gridSize;

    let snake = [];
    let dx = 1; 
    let dy = 0;
    let foodX;
    let foodY;
    let score = 0;
    let gameLoop;
    let isGameOver = false;
    let isGameStarted = false;
    
    function drawInitialScreen() {
        ctx.fillStyle = "#222";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#fff";
        ctx.font = "20px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("按空白鍵 (Space) 開始遊戲", canvas.width / 2, canvas.height / 2 + 5);
    }

    function initGame() {
        snake = [
            { x: 5, y: 5 },
            { x: 4, y: 5 },
            { x: 3, y: 5 }
        ];
        dx = 1;
        dy = 0;
        score = 0;
        scoreDisplay.innerText = score;
        isGameOver = false;
        placeFood();
        if (gameLoop) clearTimeout(gameLoop);
        drawGame();
    }

    function placeFood() {
        foodX = Math.floor(Math.random() * tileCountX);
        foodY = Math.floor(Math.random() * tileCountY);
        
        snake.forEach(part => {
            if (part.x === foodX && part.y === foodY) {
                placeFood();
            }
        });
    }

    function drawGame() {
        if (isGameOver) {
            ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#fff";
            ctx.font = "20px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("遊戲結束 - 按空白鍵重新開始", canvas.width / 2, canvas.height / 2 + 5);
            return;
        }

        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        snake.unshift(head);

        if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) {
            isGameOver = true;
        }
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                isGameOver = true;
            }
        }

        if (head.x === foodX && head.y === foodY) {
            score++;
            scoreDisplay.innerText = score;
            placeFood();
        } else {
            snake.pop(); 
        }

        ctx.fillStyle = "#222";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        const fX = foodX * gridSize;
        const fY = foodY * gridSize;
        ctx.moveTo(fX + 5, fY + 4);
        ctx.lineTo(fX + 5, fY + 16);
        ctx.lineTo(fX + 16, fY + 10);
        ctx.fill();

        snake.forEach((part, index) => {
            ctx.fillStyle = index === 0 ? "#ff0a16" : "#e50914";
            ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 1, gridSize - 1);
        });

        if (!isGameOver) {
            gameLoop = setTimeout(drawGame, 100);
        }
    }

    window.addEventListener("keydown", (e) => {
        if(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.code) > -1) {
            e.preventDefault();
        }

        if ((!isGameStarted || isGameOver) && e.code === "Space") {
            isGameStarted = true;
            initGame();
            return;
        }

        if (!isGameStarted || isGameOver) return;

        const goingUp = dy === -1;
        const goingDown = dy === 1;
        const goingRight = dx === 1;
        const goingLeft = dx === -1;

        if (e.code === "ArrowLeft" && !goingRight) {
            dx = -1; dy = 0;
        }
        if (e.code === "ArrowUp" && !goingDown) {
            dx = 0; dy = -1;
        }
        if (e.code === "ArrowRight" && !goingLeft) {
            dx = 1; dy = 0;
        }
        if (e.code === "ArrowDown" && !goingUp) {
            dx = 0; dy = 1;
        }
    });

    drawInitialScreen();
});