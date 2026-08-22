document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('main-action-btn').addEventListener('click', window.startGame);
    document.getElementById('exit-menu-btn').addEventListener('click', window.stopGame);
    document.getElementById('reset-all-score-btn').addEventListener('click', window.resetAllScores);

    const boardElement = document.getElementById('game-board');
    if (boardElement) {
        boardElement.addEventListener('click', (event) => {
            const cell = event.target.closest('.cell');
            if (!cell || !window.active) return;

            const index = parseInt(cell.getAttribute('data-index'), 10);
            if (window.board[index] !== '') return;
            if (window.mode === 'ai' && window.turn === 'O') return;

            window.makeMove(index);
        });
    }
});
