// Записываем комбинации строкой, чтобы движок ИИ их не сломал
const horizontalStr = "0,1,2;3,4,5;6,7,8";
const verticalStr = "0,3,6;1,4,7;2,5,8";
const diagonalStr = "0,4,8;2,4,6";

// Превращаем строку в правильный массив массивов чисел
const allLinesStr = horizontalStr + ";" + verticalStr + ";" + diagonalStr;
const winningLines = allLinesStr.split(';').map(line => line.split(',').map(Number));

/**
 * Находит лучший ход для AI на основе приоритетов
 * @param {Array} board - массив состояния поля (9 элементов)
 * @returns {number} индекс выбранной клетки (0-8)
 */
export function getAiMove(board) {
    // Проверяем, может ли ИИ выиграть текущим ходом
    const winMove = findCriticalCell(board, 'O');
    if (winMove !== null) return winMove;

    // Блокируем победный ход человека
    const blockMove = findCriticalCell(board, 'X');
    if (blockMove !== null) return blockMove;

    // Пытаемся занять центр поля, если он пуст
    if (board[4] === '') return 4;

    // Выбираем случайный свободный угол
    const cornersStr = "0,2,6,8";
    const corners = cornersStr.split(',').map(Number);
    const availableCorners = corners.filter(index => board[index] === '');

    if (availableCorners.length > 0) {
        const randomCornerIndex = Math.floor(Math.random() * availableCorners.length);
        return availableCorners[randomCornerIndex];
    }

    // Совершаем случайный ход, если все тактические позиции заняты
    const emptyCells = [];
    board.forEach((cell, index) => {
        if (cell === '') emptyCells.push(index);
    });
    const randomEmptyIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomEmptyIndex];
}

// Поиск критической клетки, где у знака стоят 2 фигуры из 3 в ряд
function findCriticalCell(board, sign) {
    for (const line of winningLines) {
        const [a, b, c] = line;

        const values = [board[a], board[b], board[c]];
        const signCount = values.filter(v => v === sign).length;
        const emptyCount = values.filter(v => v === '').length;

        if (signCount === 2 && emptyCount === 1) {
            if (board[a] === '') return a;
            if (board[b] === '') return b;
            if (board[c] === '') return c;
        }
    }
    return null;
}
