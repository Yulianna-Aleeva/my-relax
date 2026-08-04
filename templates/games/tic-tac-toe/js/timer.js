let timerInterval = null;
export let timerDuration = 'none';
let timeLeft = 0;

export function setTimerDuration(duration) {
    timerDuration = duration;
}

export function startTimer(onTimeOutCallback) {
    clearInterval(timerInterval);

    // Ищем блок активного таймера на странице
    const timerDisplay = document.getElementById('active-timer-display');
    const timeLeftSpan = document.getElementById('time-left');

    if (timerDuration === 'none' || !timerDisplay || !timeLeftSpan) {
        if (timerDisplay) timerDisplay.classList.add('hidden');
        return;
    }

    timeLeft = parseInt(timerDuration, 10);
    timerDisplay.classList.remove('hidden');
    timeLeftSpan.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;

        // Обновляем основной счетчик
        if (timeLeftSpan) timeLeftSpan.textContent = timeLeft;

        // Безопасно ищем дублирующий счетчик в шаблоне, если он там есть
        const menuTimeLeftSpan = document.querySelector('#timer-wrapper #time-left');
        if (menuTimeLeftSpan) menuTimeLeftSpan.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (typeof onTimeOutCallback === 'function') {
                onTimeOutCallback();
            }
        }
    }, 1000);
}

export function stopTimer() {
    clearInterval(timerInterval);
    const timerDisplay = document.getElementById('active-timer-display');
    if (timerDisplay) timerDisplay.classList.add('hidden');
}
