# Практическая работа № 13 — Composition API

Продолжение менеджера ПР 12 без потери поиска, фильтра, добавления, удаления, статусов и состояний. Исходная версия сохранена отдельным коммитом. По умолчанию загружается новый dataset: active=true → done, иначе new; отсутствующий priority → 1. Кнопка «Данные ПР 12» позволяет сравнить старые сценарии.

## Запуск
Node.js 20.19+ или 22.12+. `npm install`, `npm run dev` (http://localhost:5173), `npm test`, `npm run build`, `npm run preview`.

## Миграция по migration_map.csv
| Options API | Composition API | Пример |
|---|---|---|
| data | ref/reactive | items, query |
| computed | computed | visibleItems, count |
| methods | functions | addItem, removeItem |
| mounted | onMounted | load |
| props | defineProps | ItemCard.item |
| emits | defineEmits | remove/status |

Composable useItems хранит состояние, загрузку, фильтры, изменения; не обращается к DOM. В JS ref читается через .value, в шаблоне Vue разворачивает его автоматически. Компоненты отвечают за отображение.

## Проверка
Кнопки empty_list и missing_optional используют edge_cases.json. Ожидается пустой список и запись «Без статуса» со статусом new. Тесты сверяют эти сценарии и исходный фильтр. Сборка и браузерные проверки требуют запуска с зависимостями.
