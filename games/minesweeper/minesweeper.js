import { initEngine, startGameSession, stopGameSession, handleCellLeftClick, handleCellRightClick } from './js/game-logic.js';
import { resetScreenToMenu } from './js/screen-updater.js';

// Глобальные элементы интерфейса
const mainActionBtn = document.getElementById('main-action-btn');
const exitMenuBtn = document.getElementById('exit-menu-btn');
const changeSizeBtn = document.getElementById('change-size-btn');
const boardContainer = document.getElementById('minesweeper-board');
const smileyBtn = document.getElementById('smiley-btn');

// Инициализация при загрузке скрипта
init();

function init() {
    initEngine();
    setupEventListeners();
}

function setupEventListeners() {
    // Основные управляющие кнопки
    mainActionBtn.addEventListener('click', startGame);
    exitMenuBtn.addEventListener('click', stopGame);
    changeSizeBtn.addEventListener('click', changeSize);
    smileyBtn.addEventListener('click', startGame); // Клик по смайлику перезапускает игру с текущим размером

    // Делегирование событий клика на игровом поле
    boardContainer.addEventListener('click', (e) => {
        const cell = e.target.closest('.cell');
        if (!cell) return;
        const index = parseInt(cell.dataset.index, 10);
        handleCellLeftClick(index);
    });

    // Правый клик для установки флажка (контекстное меню отключаем)
    boardContainer.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const cell = e.target.closest('.cell');
        if (!cell) return;
        const index = parseInt(cell.dataset.index, 10);
        handleCellRightClick(index);
    });
}

function startGame() {
    // Получаем выбранный размер поля из селектора перед стартом
    const difficultySelect = document.getElementById('difficulty-select');
    const selectedMode = difficultySelect ? difficultySelect.value : '8x8'; // '8x8', '10x10' или '12x12'

    // Переключаем видимость блоков в HTML
    document.getElementById('setup-menu').classList.add('hidden');
    mainActionBtn.classList.add('hidden');

    document.getElementById('game-panel').classList.remove('hidden');
    boardContainer.classList.remove('hidden');
    changeSizeBtn.classList.remove('hidden');
    exitMenuBtn.classList.remove('hidden');

    // Запускаем игровую сессию в движке
    startGameSession(selectedMode);
}

function stopGame() {
    stopGameSession();
    resetScreenToMenu();
}

function changeSize() {
    stopGameSession();
    resetScreenToMenu();
    // Дополнительно фокусируем внимание на меню выбора размера
    document.getElementById('setup-menu').classList.remove('hidden');
}
