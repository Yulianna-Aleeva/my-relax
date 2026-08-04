/**
 * Функция для случайного выбора первого ходящего игрока
 * @returns {string} 'X' или 'O'
 */
export function getRandomFirstPlayer() {
    return Math.random() < 0.5 ? 'X' : 'O';
}
