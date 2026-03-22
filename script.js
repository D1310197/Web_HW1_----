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
});