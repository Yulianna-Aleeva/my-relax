window.board = ['', '', '', '', '', '', '', '', ''];
window.turn = 'X';
window.active = false;
window.mode = 'vs';
window.score = { X: 0, O: 0 };

window.startGame = function() {
    window.board = ['', '', '', '', '', '', '', '', ''];
    window.active = true;
    window.mode = document.getElementById('game-mode').value;

    const timerSelect = document.getElementById('timer-select');
    window.setTimerDuration(timerSelect ? timerSelect.value : 'none');

    document.getElementById('setup-menu').classList.add('hidden');
    document.getElementById('game-board').classList.remove('hidden');
    document.getElementById('game-status').classList.remove('hidden');
    document.getElementById('main-action-btn').classList.add('hidden');
    document.getElementById('reset-all-score-btn').classList.remove('hidden');

    const exitBtn = document.getElementById('exit-menu-btn');
    exitBtn.textContent = 'Прервать игру';
    exitBtn.classList.remove('hidden');

    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.removeAttribute('data-sign');
    });

    window.turn = Math.random() < 0.5 ? 'X' : 'O';
    window.updateBackgroundAndStatus();
    window.runTimerLogic();

    if (window.mode === 'ai' && window.turn === 'O') {
        setTimeout(() => window.makeMove(window.getAiMove()), 600);
    }
};

window.stopGame = function() {
    window.active = false;
    window.stopTimer();

    document.getElementById('setup-menu').classList.remove('hidden');
    document.getElementById('game-board').classList.add('hidden');
    document.getElementById('game-status').classList.add('hidden');

    const mainBtn = document.getElementById('main-action-btn');
    mainBtn.textContent = 'Начать игру';
    mainBtn.classList.remove('hidden');

    document.getElementById('exit-menu-btn').classList.add('hidden');
    document.getElementById('reset-all-score-btn').classList.add('hidden');

    window.resetBackgroundToMenu();
};
