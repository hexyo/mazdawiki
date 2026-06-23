# MX-5 Wiki

Статический справочный сайт по Mazda MX-5 с переключаемыми кузовами **NC / ND** и языками **EN / RU**.

## Запуск
Открыть `index.html` в браузере. Сборка и сервер не нужны.

## Структура
- `index.html` — каркас и шапка с переключателями
- `styles.css` — светлая тема, акцент Soul Red
- `app.js` — состояние (localStorage) и рендеринг
- `content.js` — весь контент: `content[body][lang]` (faq / service / parts / tuning / shops / links / manuals)
- `i18n.js` — строки интерфейса
- `assets/manuals/` — файлы PDF-мануалов

## Где хранить PDF-мануалы
Раскладка по поколению и типу документа (имена файлов — латиницей, без пробелов):

```
assets/manuals/
  nc/
    workshop/   — заводское руководство по ремонту
    owners/     — руководство пользователя
    epc/        — каталог запчастей
  nd/
    workshop/
    owners/
    epc/
```

Пример: `assets/manuals/nc/workshop/mx5-nc-workshop-manual.pdf`.

## Как подключить мануал
1. Положить PDF в нужную папку, напр. `assets/manuals/nc/owners/mx5-nc-owners.pdf`.
2. В `content.js` у нужного элемента `manuals` указать относительный путь и снять «скоро»:
   ```js
   { title: "Руководство пользователя", description: "...",
     url: "assets/manuals/nc/owners/mx5-nc-owners.pdf", status: "available" }
   ```
Относительные пути работают и при открытии через `file://`, и на любом хостинге.

## Как добавить/изменить контент
Редактировать `content.js` — секции `faq`, `service`, `parts`, `tuning`, `shops`, `links`, `manuals` для каждой пары `body`/`lang`.
Раздел `parts` (партномера) — только у NC; скрыт по умолчанию, раскрывается по клику.
