window.getAiMove = function() {
    const currentBoard = window.board;

    for (let i = 0; i < currentBoard.length; i++) {
        if (currentBoard[i] === '') {
            currentBoard[i] = 'O';
            if (window.aiSimulate(currentBoard, 'O')) { currentBoard[i] = ''; return i; }
            currentBoard[i] = '';
        }
    }

    for (let i = 0; i < currentBoard.length; i++) {
        if (currentBoard[i] === '') {
            currentBoard[i] = 'X';
            if (window.aiSimulate(currentBoard, 'X')) { currentBoard[i] = ''; return i; }
            currentBoard[i] = '';
        }
    }

    if (currentBoard[4] === '') return 4;

    const freeCells = [];
    currentBoard.forEach((val, idx) => { if (val === '') freeCells.push(idx); });
    return freeCells[Math.floor(Math.random() * freeCells.length)];
};

window.aiSimulate = function(simBoard, sym) {
    const lines = [, [3, 4, 5], [6, 7, 8],
, [1, 4, 7], [2, 5, 8],
, [2, 4, 6]
    ];

    for (let i = 0; i < lines.length; i++) {
        const L = lines[i];
        if (simBoard[L[0]] === sym && simBoard[L[1]] === sym && simBoard[L[2]] === sym) {
            return true;
        }
    }
    return false;
};
