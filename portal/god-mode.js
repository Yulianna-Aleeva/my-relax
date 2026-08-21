// Логика режима Бога и синхронизации печенек для всего портала
(function() {
    // Константы секретных кодов
    const GOD_CODE = "1965";
    const NORMAL_CODE = "5691";
    let inputBuffer = "";

    // Настройки размеров и позиционирования для игровых вкладок
    const STYLES_CONFIG = {
        iconSize: "5rem",        // Сделали еще крупнее (было 4rem) для идеальной заметности
        cookieSize: "2.5rem",    // Крупный и четкий размер для текста баланса и печеньки
        paddingX: "40px",        // Отступ от краев экрана для идеального угла в играх
        paddingTop: "20px"       // Отступ от верхнего края экрана в играх
    };

    // Функция обновления шапки на текущей странице
    function updatePageHeader() {
        const header = document.querySelector('.portal-header');
        const luminary = document.getElementById('theme-luminary');
        const cookieCount = document.getElementById('cookie-count');
        const cookieStatic = document.getElementById('cookie-static-icon');

        // Проверяем наличие базы смайликов в глобальной видимости
        if (!window.EmojiConfig) return;

        // Определяем, на главной мы странице или в игре
        const isIndexPage = !!document.getElementById('portal-content');

        // Поиск левого и правого контейнеров
        const leftBox = document.querySelector('.header-left');
        const rightBox = document.querySelector('.header-right');

        // Прижимаем к углам ТОЛЬКО в играх, на главной странице оставляем твои родные CSS-стили
        if (!isIndexPage) {
            if (leftBox) {
                leftBox.style.setProperty("position", "absolute", "important");
                leftBox.style.setProperty("left", STYLES_CONFIG.paddingX, "important");
                leftBox.style.setProperty("top", STYLES_CONFIG.paddingTop, "important");
                leftBox.style.setProperty("padding", "0", "important");
                leftBox.style.setProperty("cursor", "pointer", "important"); // Указатель курсора для ссылки
            }
            if (rightBox) {
                rightBox.style.setProperty("position", "absolute", "important");
                rightBox.style.setProperty("right", STYLES_CONFIG.paddingX, "important");
                rightBox.style.setProperty("top", STYLES_CONFIG.paddingTop, "important");
                rightBox.style.setProperty("padding", "0", "important");
            }
        }

        // Настройка аккуратного нейтрального фонда-капсулы для печенек
        const cookieContainer = document.querySelector('.cookie-container');
        if (cookieContainer) {
            // На главной (темной) — светлый фон. В игре (светлой) — аккуратный темный фон
            const bgCapsule = isIndexPage ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.06)";
            const borderCapsule = isIndexPage ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(0, 0, 0, 0.08)";

            cookieContainer.style.setProperty("background", bgCapsule, "important");
            cookieContainer.style.setProperty("backdrop-filter", "blur(10px)", "important");
            cookieContainer.style.setProperty("padding", "8px 24px", "important");
            cookieContainer.style.setProperty("border-radius", "50px", "important");
            cookieContainer.style.setProperty("border", borderCapsule, "important");
            cookieContainer.style.setProperty("display", "inline-flex", "important");
            cookieContainer.style.setProperty("align-items", "center", "important");
            cookieContainer.style.setProperty("gap", "12px", "important");
        }

        // Восстанавливаем статичную печеньку и ее размер
        if (cookieStatic) {
            cookieStatic.innerText = window.EmojiConfig.portal.cookie;
            cookieStatic.style.setProperty("font-size", STYLES_CONFIG.cookieSize, "important");
            cookieStatic.style.setProperty("margin", "0", "important");
        }

        // Если базовых элементов шапки нет, останавливаем выполнение
        if (!luminary || !cookieCount) return;

        // Задаем крупные, заметные размеры шрифтов
        luminary.style.setProperty("font-size", STYLES_CONFIG.iconSize, "important");
        cookieCount.style.setProperty("font-size", STYLES_CONFIG.cookieSize, "important");

        // Превращаем Луну/Солнце в ссылку для возврата на главную (только если мы внутри игры)
        if (!isIndexPage && !luminary.onclick) {
            luminary.onclick = function() {
                window.location.href = "../../index.html"; // Безопасный переход на главную
            };
        }

        // Проверяем состояние режима бога в памяти браузера
        const isGodMode = localStorage.getItem("godMode") === "true";
        const emoji = window.EmojiConfig.portal;

        if (isGodMode) {
            if (header) header.classList.add("god-mode");
            luminary.innerText = emoji.sun;
            cookieCount.innerText = emoji.infinity;
        } else {
            if (header) header.classList.remove("god-mode");
            luminary.innerText = emoji.moon;
            cookieCount.innerText = localStorage.getItem("userCookies") || "100";
        }
    }

    // Глобальный слушатель клавиатуры для ввода чит-кодов
    window.addEventListener("keydown", (event) => {
        if (event.key.length === 1) {
            inputBuffer += event.key;

            if (inputBuffer.length > 4) {
                inputBuffer = inputBuffer.substring(inputBuffer.length - 4);
            }

            // Активация режима Бога
            if (inputBuffer === GOD_CODE) {
                localStorage.setItem("godMode", "true");
                updatePageHeader();
                inputBuffer = "";
            }

            // Возврат в обычный режим
            if (inputBuffer === NORMAL_CODE) {
                localStorage.setItem("godMode", "false");
                updatePageHeader();
                inputBuffer = "";
            }
        }
    });

    window.updateHeaderUI = updatePageHeader;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updatePageHeader);
    } else {
        updatePageHeader();
    }
})();
