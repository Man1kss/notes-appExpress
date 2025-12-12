# Список заметок - Express приложение

## Требования
- Node.js 14+

## Установка
npm install
npm start

## API Endpoints
| Метод | Путь | Описание |
|-------|------|----------|
| GET | /api/notes | Все заметки |
| GET | /api/notes/:id | Заметка по ID |
| GET | /api/notes/search?title=... | Поиск по заголовку |
| POST | /api/notes | Создать заметку |
| PUT | /api/notes/:id | Обновить заметку |
| DELETE | /api/notes/:id | Удалить заметку |

## Структура проекта
- server.js - основной сервер
- routes/notes.js - маршруты
- controllers/notesController.js - логика
- middleware/logger.js - пользовательский middleware
- public/ - статические файлы

## Скриншоты

![get](screenshots/image.png)

![get](screenshots/image-1.png)

![post](screenshots/image-2.png)

![put](screenshots/image-3.png)

![get](screenshots/image-4.png)

![delete](screenshots/image-5.png)

![терминал](screenshots/image-6.png)