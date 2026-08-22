// Отрисовщик: управляет визуальной частью — цветами сторон, знаками и табло счета
const sideScoreX = document.getElementById('score-x');
const sideScoreO = document.getElementById('score-o');
const boardCells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('game-status');

// Переключение цветов фонов и текста хода (классы .turn-x-state / .turn-o-state)
window.updateBackgroundAndStatus = function() {
    const emoji = window.EmojiConfig ? window.EmojiConfig.ticTacToe : { playerX: "X", playerO: "O" };

    if (window.turn === 'X') {
        document.body.classList.remove('turn-o-state'); // Убираем мятный цвет фона игрока О
        document.body.classList.add('turn-x-state');    // Включаем нежно-бежевый цвет фона игрока Х
        statusDisplay.textContent = `Turn: ${emoji.playerX}`;
    } else {
        document.body.classList.remove('turn-x-state'); // Убираем нежно-бежевый цвет фона игрока Х
        document.body.classList.add('turn-o-state');    // Включаем мятный цвет фона игрока О
        statusDisplay.textContent = `Turn: ${emoji.playerO}`;
    }
};

// Вывод знака в нажатую ячейку на экране
window.drawSignInCell = function(index, player) {
    const cell = boardCells[index]; // Находим конкретную ячейку по её числовому индексу от 0 до 8
    if (!cell) return;

    const emoji = window.EmojiConfig ? window.EmojiConfig.ticTacToe : { playerX: "X", playerO: "O" };
    const visualSign = player === 'X' ? emoji.playerX : emoji.playerO;

    cell.textContent = visualSign; // Записываем знак в текстовый контент выбранной ячейки
    cell.setAttribute('data-sign', player); // Запись знака в HTML-атрибут для применения CSS-стилей
};

// Вывод актуальных цифр на боковые табло счёта
window.updateScoreBoard = function() {
    if (sideScoreX) sideScoreX.textContent = window.score.X; // Обновление счетчика левой панели
    if (sideScoreO) sideScoreO.textContent = window.score.O; // Обновление счетчика правой панели
};

// Сброс цвета фонов к нейтральному состоянию главного меню (.menu-state)
window.resetBackgroundToMenu = function() {
    document.body.classList.remove('turn-x-state', 'turn-o-state'); // Удаление игровых классов темы
    document.body.classList.add('menu-state'); // Активация базового нейтрального фона для меню настроек
};
