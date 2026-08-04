import { getAiMove } from './js/ai-logic.js';
import { checkGameResult } from './js/win-checker.js';
import { startTimer, stopTimer, setTimerDuration } from './js/timer.js';
import {
    updateBackgroundAndStatus, drawSignInCell, updateScoreBoard, resetBackgroundToMenu
} from './js/screen-updater.js';

// Глобальное состояние игры
export let board = ['', '', '', '', '', '', '', '', ''];
export let currentPlayer = 'X';
export let isGameActive = false;
export let gameMode = 'vs';
export let scores = { X: 0, O: 0 };

// Получение элементов управления из разметки
const gameBoard = document.getElementById('game-board');
const cells = document.querySelectorAll('.cell');
const mainActionBtn = document.getElementById('main-action-btn');
const exitMenuBtn = document.getElementById('exit-menu-btn');
const resetAllScoreBtn = document.getElementById('reset-all-score-btn');
const setupMenu = document.getElementById('setup-menu');
const gameStatus = document.getElementById('game-status');

// Запускаем инициализацию сразу
init();

function init() {
    setupEventListeners();
}

function setupEventListeners() {
    mainActionBtn.addEventListener('click', startGame);
    exitMenuBtn.addEventListener('click', stopGame);
    resetAllScoreBtn.addEventListener('click', resetAllScores);
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
}

// Локальный выбор случайного первого игрока взамен внешней утилиты
function getRandomFirstPlayer() {
    return Math.random() < 0.5 ? 'X' : 'O';
}

export function togglePlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

export function getCurrentPlayer() {
    return currentPlayer;
}

export function getScores() {
    return scores;
}

function startGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    isGameActive = true;

    // Считываем настройки ДО скрытия меню настроек
    gameMode = document.getElementById('game-mode').value;
    const timerSelect = document.getElementById('timer-select');
    const selectedDuration = timerSelect ? timerSelect.value : 'none';
    setTimerDuration(selectedDuration);

    setupMenu.classList.add('hidden');
    gameBoard.classList.remove('hidden');
    gameStatus.classList.remove('hidden');
    mainActionBtn.classList.add('hidden');
    resetAllScoreBtn.classList.remove('hidden');
    exitMenuBtn.textContent = 'Прервать игру';
    exitMenuBtn.classList.remove('hidden');

    cells.forEach(cell => {
        cell.textContent = '';
        cell.removeAttribute('data-sign');
    });

    currentPlayer = getRandomFirstPlayer();
    updateBackgroundAndStatus();
    runTimerLogic();

    if (gameMode === 'ai' && currentPlayer === 'O') {
        setTimeout(() => makeMove(getAiMove(board)), 600);
    }
}

function stopGame() {
    isGameActive = false;
    stopTimer();

    setupMenu.classList.remove('hidden');
    gameBoard.classList.add('hidden');
    gameStatus.classList.add('hidden');
    mainActionBtn.textContent = 'Начать игру';
    mainActionBtn.classList.remove('hidden');
    exitMenuBtn.classList.add('hidden');
    resetAllScoreBtn.classList.add('hidden');

    resetBackgroundToMenu();
}

function handleCellClick(event) {
    const index = parseInt(event.target.getAttribute('data-index'), 10);
    if (board[index] !== '' || !isGameActive) return;
    if (gameMode === 'ai' && currentPlayer === 'O') return;

    makeMove(index);
}

function runTimerLogic() {
    startTimer(() => {
        if (!isGameActive) return;

        togglePlayer();
        updateBackgroundAndStatus();

        if (gameMode === 'ai' && currentPlayer === 'O' && isGameActive) {
            setTimeout(() => makeMove(getAiMove(board)), 600);
        } else {
            runTimerLogic();
        }
    });
}

// Вынесен из меню настроек
export function makeMove(index) {
    if (!isGameActive) return;

    board[index] = currentPlayer;
    drawSignInCell(index, currentPlayer);
    stopTimer();

    const result = checkGameResult(board);

    if (result) {
        handleGameEnd(result);
    } else {
        togglePlayer();
        updateBackgroundAndStatus();

        if (gameMode === 'ai' && currentPlayer === 'O' && isGameActive) {
            setTimeout(() => makeMove(getAiMove(board)), 600);
        } else {
            runTimerLogic();
        }
    }
}

function handleGameEnd(result) {
    isGameActive = false;
    stopTimer();

    if (result === 'draw') {
        gameStatus.textContent = 'Ничья!';
    } else {
        gameStatus.textContent = `Победил игрок ${result}!`;
        scores[result]++;
        updateScoreBoard();
    }

    mainActionBtn.textContent = 'Играть снова';
    mainActionBtn.classList.remove('hidden');
    exitMenuBtn.textContent = 'В меню игры';
}

function resetAllScores() {
    scores.X = 0;
    scores.O = 0;
    updateScoreBoard();
}
