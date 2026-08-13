// emoji.js — Единая база всех эмодзи для вашего портала отдыха

export const EmojiConfig = {
    // Главный экран и глобальные режимы
    portal: {
        moon: "🌙",
        sun: "☀️",
        cookie: "🍪",
        infinity: "♾️"
    },

    // Сапёр (Газон, Вода и Подсолнухи)
    minesweeper: {
        // Кнопка-смайлик на панели управления
        smileyNormal: "🙂",
        smileyScared: "😮",
        smileyFail: "😵",
        smileyWin: "😎",

        // Объекты на поле
        grass: "",        // Пусто, так как это зеленый газон из CSS
        water: "💧",      // Эмодзи для пустых открытых клеток (если захочется)
        sunflower: "🌻",  // Вместо флажка
        mine: "💣",       // Обычная мина
        explosion: "💥",  // Мина, на которой взорвались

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
