/* =========================================
   LAB-RATS CLEAN & FAST UI
   ========================================= */

:root {
    /* Сохраняем переменные, на которые ссылается script.js */
    --neon-cyan: #00f2ff;
    --neon-green: #39ff14;
    --neon-orange: #ffa500;
    --neon-yellow: #ffff00;
    --danger: #ff3131;
    --encrypted-blue: #0088ff;
    --terminal-green: #39ff14;

    /* Новые базовые цвета */
    --bg-base: #0a0c10;
    --bg-panel: #12161f;
    --bg-hover: #1c222e;
    --border: #2a303c;
    --text-main: #e6edf3;
    --text-muted: #8b949e;
    --font-main: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    --font-mono: "JetBrains Mono", "Consolas", monospace;
}

/* Базовый сброс и фон */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background-color: var(--bg-base) !important;
    color: var(--text-main) !important;
    font-family: var(--font-main) !important;
    line-height: 1.5;
    /* Убираем тяжелые картинки и анимации */
    background-image: none !important; 
    overflow-x: hidden;
}

/* Отключаем тяжелые эффекты для производительности */
* {
    animation: none !important;
    transition: background-color 0.1s, border-color 0.1s, color 0.1s !important;
    box-shadow: none !important;
    text-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

/* Заголовки */
h1, h2, h3, h4 {
    color: var(--text-main) !important;
    font-weight: 600 !important;
    margin-bottom: 15px;
    letter-spacing: 0;
}

h2 { font-size: 1.25rem; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
h3 { font-size: 1rem; }

/* Карточки (блоки с информацией) */
.card {
    background-color: var(--bg-panel) !important;
    border: 1px solid var(--border) !important;
    border-radius: 8px !important;
    padding: 20px !important;
    margin-bottom: 20px !important;
}

/* Кнопки */
button, .btn, input[type="submit"] {
    background-color: var(--bg-panel) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border) !important;
    border-radius: 6px !important;
    padding: 8px 16px !important;
    font-family: var(--font-main) !important;
    font-size: 0.85rem !important;
    font-weight: 500 !important;
    cursor: pointer !important;
    outline: none !important;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

button:hover, .btn:hover {
    background-color: var(--bg-hover) !important;
    border-color: var(--text-muted) !important;
}

/* Активные кнопки (когда нажаты) */
button.active, .btn.active {
    background-color: var(--neon-cyan) !important;
    color: #000 !important;
    border-color: var(--neon-cyan) !important;
}

/* Кнопки опасных действий */
button[style*="danger"], .btn-danger {
    color: var(--danger) !important;
    border-color: rgba(255, 49, 49, 0.3) !important;
}

/* Поля ввода */
input[type="text"], input[type="password"], input[type="number"], textarea, select {
    background-color: var(--bg-base) !important;
    color: var(--text-main) !important;
    border: 1px solid var(--border) !important;
    border-radius: 6px !important;
    padding: 10px 12px !important;
    font-family: var(--font-mono) !important;
    font-size: 0.85rem !important;
    width: 100%;
    outline: none;
}

input:focus, textarea:focus, select:focus {
    border-color: var(--neon-cyan) !important;
}

/* Таблицы (список устройств) */
table {
    width: 100% !important;
    border-collapse: collapse !important;
    background-color: var(--bg-panel) !important;
    border: 1px solid var(--border) !important;
    border-radius: 8px !important;
    overflow: hidden !important;
    margin-bottom: 20px;
}

th, td {
    padding: 12px 16px !important;
    text-align: left !important;
    border-bottom: 1px solid var(--border) !important;
    font-size: 0.85rem !important;
}

th {
    background-color: rgba(0,0,0,0.2) !important;
    color: var(--text-muted) !important;
    font-weight: 600 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px;
    font-size: 0.75rem !important;
}

tr:last-child td { border-bottom: none; }
tr:hover { background-color: var(--bg-hover) !important; }

/* Терминал и консоль */
pre, code, .terminal-output, #shell-output, #ghost-terminal, #log-terminal {
    background-color: #000000 !important;
    color: var(--neon-green) !important;
    font-family: var(--font-mono) !important;
    padding: 15px !important;
    border-radius: 6px !important;
    border: 1px solid var(--border) !important;
    overflow-x: auto;
    font-size: 0.85rem;
    line-height: 1.4;
}

/* Мобильный фрейм (для экрана телефона) */
.phone-frame {
    background: #000 !important;
    border: 2px solid var(--border) !important;
    border-radius: 20px !important;
    box-shadow: none !important;
}

.ghost-screen-wrapper {
    padding: 10px !important;
}

/* Навигация (вкладки) */
.nav a, .bottom-nav-link {
    display: inline-block;
    padding: 8px 16px;
    color: var(--text-muted) !important;
    text-decoration: none;
    font-size: 0.85rem;
    border-radius: 6px;
    margin-right: 5px;
    border: 1px solid transparent;
}

.nav a:hover {
    background: var(--bg-hover) !important;
    color: var(--text-main) !important;
}

.nav a.active {
    background: var(--bg-panel) !important;
    color: var(--neon-cyan) !important;
    border-color: var(--border) !important;
    font-weight: 600;
}

/* Тост-уведомления (всплывашки) */
#c2-toast {
    background: var(--bg-panel) !important;
    border: 1px solid var(--neon-cyan) !important;
    color: var(--text-main) !important;
    border-radius: 8px !important;
    box-shadow: none !important;
}

/* Информационные попапы */
#info-popup {
    background: var(--bg-panel) !important;
    border: 1px solid var(--border) !important;
    color: var(--text-main) !important;
    border-radius: 8px !important;
    box-shadow: none !important;
}
