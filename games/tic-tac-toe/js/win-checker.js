// Текстовая строка со всеми возможными комбинациями для проверки победы
const horizontalStr = "0,1,2;3,4,5;6,7,8";
const verticalStr = "0,3,6;1,4,7;2,5,8";
const diagonalStr = "0,4,8;2,4,6";

// Преобразование текстовой строки комбинаций в двумерный числовой массив
const allLinesStr = horizontalStr + ";" + verticalStr + ";" + diagonalStr;
const winningLines = allLinesStr.split(';').map(line => line.split(',').map(Number));

// Проверка игровой матрицы на наличие победной линии или ничьей
export function checkGameResult(board) {
    for (let i = 0; i < winningLines.length; i++) {
        const [a, b, c] = winningLines[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }

    if (!board.includes('')) {
        return 'draw';
    }

    return null;
}
