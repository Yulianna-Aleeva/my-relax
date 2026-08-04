// Записываем комбинации строкой, чтобы движок ИИ их не сломал
const linesString = "0,1,2|3,4,5|6,7,8|0,3,6|1,4,7|2,5,8|0,4,8|2,4,6";

// Превращаем строку в правильный массив массивов чисел
const winningLines = linesString.split('|').map(line => line.split(',').map(Number));

/**
 * Проверяет текущее состояние поля на победу или ничью
 * @param {Array} board - массив из 9 элементов
 * @returns {string|null} 'X', 'O', 'draw' или null
 */
export function checkGameResult(board) {
    for (let i = 0; i < winningLines.length; i++) {
        const [a, b, c] = winningLines[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a]; // Возвращаем победителя ('X' или 'O')
        }
    }

    if (!board.includes('')) {
        return 'draw'; // Ничья
    }

    return null; // Игра продолжается
}
