// --- НАСТРОЙКИ УРОВНЕЙ СЛОЖНОСТИ ---
const DIFFICULTY_SETTINGS = {
    easy:   { rows: 8,  cols: 8,  mines: 10, time: 60,  reward: 3,  speedBonus: 2 },
    medium: { rows: 16, cols: 16, mines: 40, time: 180, reward: 8,  speedBonus: 4 },
    hard:   { rows: 30, cols: 16, mines: 99, time: 300, reward: 20, speedBonus: 10 }
};

// --- ИГРОВЫЕ ПЕРЕМЕННЫЕ ---
let board = [];
let currentDifficulty = 'easy';
let minesLeft = 0;
let timeLeft = 0;
let timerId = null;
let isFirstClick = true;
let isGameOver = false;

// --- ДОМ-ЭЛЕМЕНТЫ ---
const elLuminary     = document.getElementById('game-luminary');
const elHeader       = document.querySelector('.game-header');
const elCookieCount  = document.getElementById('game-cookie-count');
const elCookieIcon   = document.getElementById('game-cookie-icon');
const elSmileyBtn    = document.getElementById('smiley-btn');
const elHintSafeBtn  = document.getElementById('hint-safe-btn');
const elHintRadarBtn = document.getElementById('hint-radar-btn');
const elMinesCount   = document.getElementById('mines-count');
const elTimer        = document.getElementById('game-timer');
const elBoard        = document.getElementById('minesweeper-board');
const elSetupScreen  = document.getElementById('setup-screen');
const elGamePanel    = document.getElementById('game-panel');
const elControlsPanel= document.getElementById('controls-panel');
const elStartBtn     = document.getElementById('start-btn');
const elAbandonBtn   = document.getElementById('abandon-btn');
const selectDiff     = document.getElementById('difficulty-select');

// --- 1. СИНХРОНИЗАЦИЯ ШАПКИ И ЭМОДЗИ ---
function initEngineUI() {
    const isGod = localStorage.getItem("godMode") === "true";

    // Ставим Луну или Солнце
    if (isGod) {
        elHeader.classList.add('god-mode');
        elLuminary.innerText = EmojiConfig.portal.sun;
        elCookieCount.innerText = EmojiConfig.portal.infinity;
    } else {
        elHeader.classList.remove('god-mode');
        elLuminary.innerText = EmojiConfig.portal.moon;
        elCookieCount.innerText = localStorage.getItem("userCookies") || "100";
    }

    // Расставляем остальные значки из emoji.js
    elCookieIcon.innerText = EmojiConfig.portal.cookie;
    elSmileyBtn.innerText = EmojiConfig.minesweeper.smileyNormal;
    elHintSafeBtn.innerText = `${EmojiConfig.minesweeper.hintSafe} Безопасное место (5 ${EmojiConfig.portal.cookie})`;
    elHintRadarBtn.innerText = `${EmojiConfig.minesweeper.hintRadar} Локатор мин (5 ${EmojiConfig.portal.cookie})`;
}

// --- 2. ЭФФЕКТ ЗВУКА ВОДЫ (БУЛЬК) ---
function playWaterSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(650, audioCtx.currentTime + 0.12);

        gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.45);
    } catch(e) {}
}

// --- 3. СТАРТ ИГРЫ И ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ ---
function startGame() {
    if (timerId) {clearInterval(timerId);timerId = null;}
    currentDifficulty = selectDiff.value;
    const config = DIFFICULTY_SETTINGS[currentDifficulty];

    isFirstClick = true;
    isGameOver = false;
    minesLeft = config.mines;
    timeLeft = config.time;

    // Прячем меню, показываем поле
    elSetupScreen.classList.add('hidden');
    elGamePanel.classList.remove('hidden');
    elBoard.classList.remove('hidden');
    elControlsPanel.classList.remove('hidden');

    elMinesCount.innerText = String(minesLeft).padStart(3, '0');
    elTimer.innerText = String(timeLeft).padStart(3, '0');
    elSmileyBtn.innerText = EmojiConfig.minesweeper.smileyNormal;

    buildEmptyGrid(config.rows, config.cols);
    startTimer();
}

// Строим сетку в DOM
function buildEmptyGrid(rows, cols) {
    elBoard.innerHTML = '';
    elBoard.style.gridTemplateColumns = `repeat(${cols}, 40px)`;
    board = [];

    for (let r = 0; r < rows; r++) {
        board[r] = [];
        for (let c = 0; c < cols; c++) {
            const cellEl = document.createElement('div');
            cellEl.classList.add('cell');
            cellEl.dataset.row = r;
            cellEl.dataset.col = c;

            // Нажатие левой кнопкой — раскопать
            cellEl.addEventListener('click', () => handleCellClick(r, c));
            // Нажатие правой кнопкой — подсолнух
            cellEl.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                handleCellRightClick(r, c);
            });

            elBoard.appendChild(cellEl);
            board[r][c] = { r, c, isMine: false, isOpened: false, isFlagged: false, count: 0, element: cellEl };
        }
    }
}

// --- 4. ЛОГИКА САПЁРА (БЕЗОПАСНЫЙ КЛИК) ---
function handleCellClick(r, c) {
    if (isGameOver || board[r][c].isOpened || board[r][c].isFlagged) return;

    if (isFirstClick) {
        isFirstClick = false;
        generateMines(r, c);
    }

    if (board[r][c].isMine) {
        triggerExplosion(r, c);
    } else {
        openCell(r, c);
        checkWinCondition();
    }
}

function generateMines(startRow, startCol) {
    const config = DIFFICULTY_SETTINGS[currentDifficulty];
    let placed = 0;

    while (placed < config.mines) {
        const r = Math.floor(Math.random() * config.rows);
        const c = Math.floor(Math.random() * config.cols);

        // Первый клик и его окружение должны быть абсолютно чистыми от мин
        if (!board[r][c].isMine && (Math.abs(r - startRow) > 1 || Math.abs(c - startCol) > 1)) {
            board[r][c].isMine = true;
            placed++;
        }
    }

    // Считаем цифры вокруг
    for (let r = 0; r < config.rows; r++) {
        for (let c = 0; c < config.cols; c++) {
            if (board[r][c].isMine) continue;
            let count = 0;
            for (let i = -1; i <= 1; i++) {
                for (let j = -1; j <= 1; j++) {
                    if (board[r + i]?.[c + j]?.isMine) count++;
                }
            }
            board[r][c].count = count;
        }
    }
}

function openCell(r, c) {
    if (board[r]?.[c] === undefined || board[r][c].isOpened || board[r][c].isFlagged) return;

    const cell = board[r][c];
    cell.isOpened = true;
    cell.element.classList.add('opened');

    if (cell.count > 0) {
        // Клетка с цифрой — Земля
        cell.element.classList.add('earth', `num-${cell.count}`);
        cell.element.innerText = cell.count;
    } else {
        // Пустая клетка — Вода со звуком булька
        cell.element.classList.add('water');
        playWaterSound();

        // Рекурсивно открываем соседей для пустых клеток
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                openCell(r + i, c + j);
            }
        }
    }
}

// Ставим подсолнух
function handleCellRightClick(r, c) {
    if (isGameOver || board[r][c].isOpened) return;

    const cell = board[r][c];
    cell.isFlagged = !cell.isFlagged;
    cell.element.classList.toggle('sunflower');

    minesLeft += cell.isFlagged ? -1 : 1;
    elMinesCount.innerText = String(Math.max(0, minesLeft)).padStart(3, '0');
}

// --- 5. КОНЕЦ ИГРЫ ---
function triggerExplosion(row, col) {
    isGameOver = true;
    clearInterval(timerId);
    elSmileyBtn.innerText = EmojiConfig.minesweeper.smileyFail;

    // Взрываем нажатую клетку
    board[row][col].element.innerText = EmojiConfig.minesweeper.explosion;

    // Показываем остальные мины
    board.flat().forEach(cell => {
        if (cell.isMine && !cell.isFlagged) {
            cell.element.classList.add('earth');
            cell.element.innerText = EmojiConfig.minesweeper.mine;
        }
    });
    alert("Упс, бум! 💥 Хотите попробовать снова?");
}

function checkWinCondition() {
    const config = DIFFICULTY_SETTINGS[currentDifficulty];
    const totalCells = config.rows * config.cols;
    const openedCells = board.flat().filter(c => c.isOpened).length;

    if (openedCells === totalCells - config.mines) {
        isGameOver = true;
        clearInterval(timerId);
        elSmileyBtn.innerText = EmojiConfig.minesweeper.smileyWin;

        // Награда печеньками
        const isGod = localStorage.getItem("godMode") === "true";
        if (!isGod) {
            let currentCookies = parseInt(localStorage.getItem("userCookies")) || 100;
            currentCookies += config.reward;
            localStorage.setItem("userCookies", currentCookies);
        }

        alert(`Победа! Вы выкопали весь газон и получили ${config.reward} печенек! 🍪`);
        initEngineUI();
        returnToSetup();
    }
}

// --- 6. ТАЙМЕР И НАВИГАЦИЯ ---
function startTimer() {
    clearInterval(timerId);
    timerId = setInterval(() => {
        timeLeft--;
        elTimer.innerText = String(Math.max(0, timeLeft)).padStart(3, '0');

        if (timeLeft <= 0) {
            clearInterval(timerId);
            isGameOver = true;
            elSmileyBtn.innerText = EmojiConfig.minesweeper.smileyFail;
            alert("Время блица истекло! ⏳ Газон взорвался.");
        }
    }, 1000);
}

function returnToSetup() {
    clearInterval(timerId);
    elSetupScreen.classList.remove('hidden');
    elGamePanel.classList.add('hidden');
    elBoard.classList.add('hidden');
    elControlsPanel.classList.add('hidden');
}

// --- СЛУШАТЕЛИ КНОПОК ---
elStartBtn.addEventListener('click', startGame);
// Перезапуск игры кликом на смайлик
elSmileyBtn.addEventListener('click', () => {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
    }
    startGame();
});
