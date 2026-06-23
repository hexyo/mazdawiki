# MX-5 Wiki

Статический справочный сайт по Mazda MX-5 с переключаемыми кузовами **NC / ND** и языками **EN / RU**.

## Запуск
Открыть `index.html` в браузере. Сборка и сервер не нужны.

## Структура
- `index.html` — каркас и шапка с переключателями
- `styles.css` — тёмная тема, акцент Soul Red
- `app.js` — состояние (localStorage) и рендеринг
- `content.js` — весь контент: `content[body][lang]` (faq / service / links / manuals)
- `i18n.js` — строки интерфейса
- `assets/manuals/` — папка для файлов мануалов

## Как добавить мануал
1. Положить файл в `assets/manuals/`.
2. В `content.js` у нужного элемента `manuals` указать `url: "assets/manuals/имя.pdf"` и убрать `status: "soon"` (или поставить `status: "available"`).

## Как добавить/изменить контент
Редактировать `content.js` — секции `faq`, `service`, `links`, `manuals` для каждой пары `body`/`lang`.
