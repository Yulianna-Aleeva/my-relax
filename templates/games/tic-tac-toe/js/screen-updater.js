// Импортируем функции получения данных, а не сами переменные напрямую
import { getCurrentPlayer, getScores } from '../tic-tac-toe.js';

const body = document.body;
const gameStatus = document.getElementById('game-status');
const scoreXDisplay = document.getElementById('score-x');
const scoreODisplay = document.getElementById('score-o');

export function updateBackgroundAndStatus() {
    const player = getCurrentPlayer();
    body.className = player === 'X' ? 'turn-x' : 'turn-o';
    gameStatus.textContent = `Ходит игрок: ${player}`;
}

export function drawSignInCell(index, sign) {
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    if (cell) {
        cell.textContent = sign;
        cell.setAttribute('data-sign', sign);
    }
}

export function updateScoreBoard() {
    const currentScores = getScores();
    if (scoreXDisplay) scoreXDisplay.textContent = currentScores.X;
    if (scoreODisplay) scoreODisplay.textContent = currentScores.O;
}

export function resetBackgroundToMenu() {
    body.className = 'menu-state';
}
