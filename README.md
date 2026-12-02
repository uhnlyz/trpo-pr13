# Практическая работа № 12 — Vue 3 Options API

## Результат
Менеджер учебных задач: 12 записей из dataset, поиск, фильтр, добавление, удаление и изменение статуса. Состояния loading/error/empty/success воспроизводятся кнопками по ui_states.json.

## Запуск
Node.js 20.19+ или 22.12+. Структура соответствует шаблону `npm create vite@latest -- --template vue` (файлы подготовлены вручную).
```bash
npm install
npm run dev
npm run test
npm run build
npm run preview
```
Адрес dev: http://localhost:5173.

## Архитектура
- public/data — исходные JSON (копии dataset).
- App.vue — владелец состояния, data, computed (visibleItems и count), methods, mounted.
- FilterPanel — получает props, отправляет filter/query; ItemList передаёт записи ItemCard.
- ItemCard — отправляет remove/status; props не меняются.
- logic.js — загрузка через fetch, нормализация и фильтрация.
- styles.css — адаптивная сетка.
Данные загружаются при mounted; выбор фильтра пересчитывает computed. Изменения хранятся в памяти до перезагрузки.

## Проверка
См. docs/checklist.md. Автоматический тест запускается npm test. Сборку и Console необходимо проверить после установки зависимостей.
