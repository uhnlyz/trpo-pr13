# Практическая работа № 13 - Composition API

## Что сделано
Перенос приложения из ПР 12 на Composition API. Поиск, фильтр, добавление, удаление и смена статуса остались. Старая версия сохранена в истории, есть ветка composition-api.

По умолчанию загружаются 10 записей из нового items.json. active=true означает done, иначе new. Если нет priority, используется 1. Кнопка «Данные ПР 12» загружает старый набор для сравнения.

## Как запустить
Node.js 20.19+ или 22.12+.
```bash
npm install
npm run dev
```
Открыть http://localhost:5173.

## Что поменялось
Карта перехода из migration_map.csv:

| Options API | Composition API |
|---|---|
| data | ref/reactive |
| computed | computed |
| methods | функции |
| mounted | onMounted |
| props | defineProps |
| emits | defineEmits |

Загрузка, фильтры и действия с задачами теперь в composable useItems. В скрипте ref используется с .value, в шаблоне без него.

## Проверка
```bash
npm test
npm run build
npm run preview
```
Кнопки empty_list и missing_optional используют edge_cases.json. Проверяется пустой список и запись «Без статуса» со статусом new. Тесты, сборка и проверка в Chromium прошли на коммите d4a1cf8.
