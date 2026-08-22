let stepInterval = null;
let duration = 'none';
const timerBox = document.getElementById('active-timer-display');
const timeText = document.getElementById('time-left');

window.setTimerDuration = function(seconds) {
    duration = seconds;
};

window.startTimer = function(onTimeOut) {
    clearInterval(stepInterval);
    if (duration === 'none') {
        timerBox?.classList.add('hidden');
        return;
    }

    timerBox?.classList.remove('hidden');
    let timeLeft = parseInt(duration, 10);
    if (timeText) timeText.textContent = timeLeft;

    stepInterval = setInterval(() => {
        timeLeft--;
        if (timeText) timeText.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(stepInterval);
            onTimeOut();
        }
    }, 1000);
};

window.stopTimer = function() {
    clearInterval(stepInterval);
    timerBox?.classList.add('hidden');
};
