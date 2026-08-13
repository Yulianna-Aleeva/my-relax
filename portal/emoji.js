// portal/emoji.js — Единая база всех эмодзи для вашего пространства отдыха

export const EmojiConfig = {
    // Главный экран портала
    portal: {
        moon: "🌙",
        sun: "☀️",
        cookie: "🍪",
        infinity: "♾️"
    },

    // Сапёр (Газон, Вода и Подсолнухи)
    minesweeper: {
        // Кнопка-смайлик состояния игры
        smileyNormal: "🙂",
        smileyScared: "😮",
        smileyFail: "😵",
        smileyWin: "😎",

        // Объекты на поле
        grass: "",        // Пустая ячейка газона (стилизуется в CSS)
        water: "💧",      // Эффект открытой пустой ячейки
        sunflower: "🌻",  // Подсолнух вместо флажка
        mine: "💣",       // Скрытая мина
        explosion: "💥",  // Мина, на которой подорвались

        // Подсказки
        hintSafe: "🔍",
        hintRadar: "🌻"
    },

    // Крестики-Нолики (ХО)
    ticTacToe: {
        playerX: "❌",
        playerO: "⭕",
        bot: "🤖",
        friend: "👤"
    }
};
