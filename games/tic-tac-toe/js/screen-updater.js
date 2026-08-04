import { getCurrentPlayer, getScores } from '../tic-tac-toe.js';

// Получение глобальных элементов оформления страницы
const body = document.body;
const gameStatus = document.getElementById('game-status');
const scoreXDisplay = document.getElementById('score-x');
const scoreODisplay = document.getElementById('score-o');

// Поиск боковых панелей для управления эффектом угасания
const panelX = document.querySelector('.side-panel.side-x');
const panelO = document.querySelector('.side-panel.side-o');

// Обновление цвета фона страницы и гашение карточки соперника
export function updateBackgroundAndStatus() {
    const player = getCurrentPlayer();
    body.className = player === 'X' ? 'turn-x' : 'turn-o';
    gameStatus.textContent = `Ходит игрок: ${player}`;

    // Переключение эффекта угасания: соперник теряется на фоне своего цвета
    if (player === 'X') {
        if (panelX) panelX.classList.remove('is-inactive');
        if (panelO) panelO.classList.add('is-inactive'); // Игрок O бледнеет при ходе X
    } else {
        if (panelO) panelO.classList.remove('is-inactive');
        if (panelX) panelX.classList.add('is-inactive'); // Игрок X бледнеет при ходе O
    }
}

// Отрисовка символа X или O внутри конкретной ячейки разметки
export function drawSignInCell(index, sign) {
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    if (cell) {
        cell.textContent = sign;
        cell.setAttribute('data-sign', sign);
    }
}

// Синхронизация текущего счета в боковых панелях с данными состояния
export function updateScoreBoard() {
    const currentScores = getScores();
    if (scoreXDisplay) scoreXDisplay.textContent = currentScores.X;
    if (scoreODisplay) scoreODisplay.textContent = currentScores.O;
}

// Сброс цвета фона к исходному состоянию и возвращение яркости обеим карточкам счета
export function resetBackgroundToMenu() {
    body.className = 'menu-state';
    if (panelX) panelX.classList.remove('is-inactive');
    if (panelO) panelO.classList.remove('is-inactive');
}
