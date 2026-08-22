// Очки: прибавляет баллы победителям в глобальный счет и обнуляет табло результатов
window.addPointToScore = function(winner) {
    if (window.score[winner] !== undefined) {
        window.score[winner]++; // Добавляем +1 к результату победителя в глобальном объекте window.score
        window.updateScoreBoard(); // Перерисовываем новые цифры счета на боковых панелях экрана через visual-manager.js
    }
};

// Полный принудительный сброс всей таблицы результатов сессии в 0
window.resetAllScores = function() {
    window.score.X = 0; // Обнуляем накопленные очки левой панели игрока X
    window.score.O = 0; // Обнуляем накопленные очки правой панели игрока O
    window.updateScoreBoard(); // Перерисовываем нули на боковых панелях табло через visual-manager.js
};
