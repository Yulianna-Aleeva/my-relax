// Контроллер раунда: фиксирует ходы в массив, опрашивает судью и объявляет итоги
window.makeMove = function(index) {
    if (!window.active) return; // Проверка активности игры: прекращаем, если матч не запущен

    window.board[index] = window.turn; // Запись знака в ячейку массива по её индексу от 0 до 8
    window.drawSignInCell(index, window.turn); // Передача индекса для отрисовки знака на экране через visual-manager.js
    window.stopTimer(); // Пауза обратного отсчета секунд на период вынесения вердикта через step-timer.js

    const result = window.checkGameResult(); // Запрос результата раунда у судьи через victory-check.js

    if (result) {
        window.handleGameEnd(result); // Завершаем текущий раунд, если найдена линия победы или ничья
    } else {
        window.turn = window.turn === 'X' ? 'O' : 'X'; // Передача очереди хода и переключение буквы игрока
        window.updateBackgroundAndStatus(); // Перекрашивание фонов сторон под текущего игрока через visual-manager.js

        if (window.mode === 'ai' && window.turn === 'O' && window.active) {
            setTimeout(() => window.makeMove(window.getAiMove()), 600); // Автоматический ход робота после паузы в 600мс из computer-mind.js
        } else {
            window.runTimerLogic(); // Перезапуск отсчета времени таймера для живого человека через turn-sequence.js
        }
    }
};

// Завершение сессии: вывод текстового вердикта на плашку и начисление очков
window.handleGameEnd = function(result) {
    window.active = false; // Выключение флажка активности текущего матча
    window.stopTimer(); // Полное выключение и скрытие тикающей плашки таймера через step-timer.js

    const statusDisplay = document.getElementById('game-status');
    if (result === 'draw') {
        statusDisplay.textContent = 'Draw!'; // Вывод сообщения о ничьей на верхнюю панель статуса
    } else {
        const emoji = window.EmojiConfig ? window.EmojiConfig.ticTacToe : { playerX: "X", playerO: "O" };
        const winSign = result === 'X' ? emoji.playerX : emoji.playerO;
        statusDisplay.textContent = `Winner: ${winSign}!`; // Вывод победителя на верхнюю панель статуса
        window.addPointToScore(result); // Начисление балла победившей стороне через score-tracker.js
    }

    const mainBtn = document.getElementById('main-action-btn');
    mainBtn.textContent = 'Play Again'; // Смена текста кнопки старта для режима реванша
    mainBtn.classList.remove('hidden'); // Возврат видимости главной синей кнопки на экран
    document.getElementById('exit-menu-btn').textContent = 'To Menu'; // Смена надписи на кнопке выхода
};
