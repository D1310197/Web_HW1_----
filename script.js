document.addEventListener("DOMContentLoaded", () => {
    const retryBtn = document.getElementById("retry-btn");
    const statusMsg = document.getElementById("status-message");

    retryBtn.addEventListener("click", () => {
        retryBtn.disabled = true;
        retryBtn.innerText = "連線中...";
        statusMsg.innerText = "";

        setTimeout(() => {
            retryBtn.disabled = false;
            retryBtn.innerText = "重新連線";
            statusMsg.innerText = "連線失敗，請檢查網路連線或稍後再試。";
        }, 2500);
    });
});