import { board, getCurrentPlayer, togglePlayer, makeMove, gameMode } from '../tic-tac-toe.js';
import { updateBackgroundAndStatus } from './screen-updater.js';
import { getAiMove } from './ai-logic.js';

// Состояние интервала и оставшегося времени ходов
let timerInterval = null;
export let timerDuration = 'none';
let timeLeft = 0;

// Установка длительности таймера на основе выбранных настроек
export function setTimerDuration(duration) {
    timerDuration = duration;
}

// Запуск обратного отсчета секунд с обновлением текстовых блоков
export function startTimer(onTimeOutCallback) {
    clearInterval(timerInterval);

    // Ищем именно тот блок, который виден игроку под заголовком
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

        // Дублируем обновление текста в два блока на всякий случай
        if (timeLeftSpan) timeLeftSpan.textContent = timeLeft;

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

// Принудительная остановка тиканья интервала и скрытие панели
export function stopTimer() {
    clearInterval(timerInterval);
    const timerDisplay = document.getElementById('active-timer-display');
    if (timerDisplay) timerDisplay.classList.add('hidden');
}
