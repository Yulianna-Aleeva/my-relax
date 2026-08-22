// Диспетчер очереди: циклически переключает игроков вручную или автоматически по таймеру
window.runTimerLogic = function() {
    window.startTimer(() => {
        if (!window.active) return; // Проверка активности игры: прекращаем, если сессия прервана

        window.turn = window.turn === 'X' ? 'O' : 'X'; // Переключение буквы активного игрока ('X' или 'O')
        window.updateBackgroundAndStatus(); // Перекрашивание экранов через visual-manager.js

        if (window.mode === 'ai' && window.turn === 'O' && window.active) {
            setTimeout(() => window.makeMove(window.getAiMove()), 600); // Автоматический ход робота после паузы в 600мс
        } else {
            window.runTimerLogic(); // Сброс и перезапуск отсчета времени таймера для живого человека
        }
    });
};
