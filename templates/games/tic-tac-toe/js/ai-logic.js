/**
 * Находит случайный ход для AI среди свободных клеток
 * @param {Array} board - массив состояния поля (9 элементов)
 * @returns {number} индекс выбранной клетки (0-8)
 */
export function getAiMove(board) {
    const emptyCells = [];

    // Собираем индексы всех пустых клеток
    board.forEach((cell, index) => {
        if (cell === '') {
            emptyCells.push(index);
        }
    });

    // Выбираем случайную из них
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomIndex];
}
