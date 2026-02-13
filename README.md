Скопируй и вставь этот текст в файл `README.md` в корне проекта:

```
# MTG Marketplace

Маркетплейс для торговли коллекционными карточками Magic: The Gathering. Игроки могут выставлять свои карточки на продажу и покупать карточки у других пользователей с возможностью поиска и фильтрации по городам.

## Структура проекта

```

mtg-marketplace/
├── backend/ # Серверная часть (Node.js, Express, PostgreSQL)
│ ├── db/ # Конфигурация базы данных
│ │ ├── config/
│ │ │ └── database.js # Настройки подключения к БД
│ │ ├── .env # Переменные окружения
│ │ └── .sequelizerc # Конфигурация Sequelize CLI
│ ├── src/
│ │ ├── config/
│ │ │ └── upload.js # Конфигурация загрузки файлов
│ │ ├── controllers/ # Контроллеры
│ │ │ ├── authController.js
│ │ │ ├── cardController.js
│ │ │ └── orderController.js
│ │ ├── middlewares/ # Middleware
│ │ │ └── authMiddleware.js
│ │ ├── models/ # Модели БД
│ │ │ ├── card.js
│ │ │ ├── index.js
│ │ │ ├── order.js
│ │ │ └── user.js
│ │ ├── routes/ # Роутеры
│ │ │ ├── authRouter.js
│ │ │ ├── cardRouter.js
│ │ │ └── orderRouter.js
│ │ ├── utils/ # Вспомогательные функции
│ │ │ └── token.js
│ │ └── app.js # Основное приложение
│ ├── uploads/ # Хранилище изображений
│ │ └── cards/ # Изображения карточек
│ ├── migrations/ # Миграции БД
│ ├── seeders/ # Сиды для тестовых данных
│ ├── server.js # Точка входа сервера
│ ├── package.json
│ └── .env.example # Пример файла окружения
│
├── frontend/ # Клиентская часть (React, Vite)
│ ├── src/
│ │ ├── components/ # React-компоненты
│ │ ├── pages/ # Страницы приложения
│ │ ├── services/ # API-сервисы
│ │ ├── store/ # Состояние приложения (Redux)
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── public/
│ ├── package.json
│ └── vite.config.js
│
├── .gitignore
└── README.md

````

## Команда

- **Бэкенд:** Роман Пендюр
- **Фронтенд:** Давид Касумян
- **Фронтенд:** Эмин Кусаинов

## Установка и запуск (бэкенд)

### Требования
- Node.js 18+
- PostgreSQL 14+
- npm или yarn

### Шаг 1: Клонирование репозитория
```bash
git clone https://github.com/RomanPendyur69/mtg-marketplace.git
cd mtg-marketplace/backend
````

### Шаг 2: Установка зависимостей

```bash
npm install
```

### Шаг 3: Настройка базы данных

1. Создайте базу данных PostgreSQL:

   ```sql
   CREATE DATABASE mtg_marketplace;
   ```

2. Скопируйте файл `.env.example` в `.env` и настройте параметры:

   ```bash
   cp db/.env.example db/.env
   ```

3. Откройте `db/.env` и укажите свои настройки:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=mtg_marketplace
   JWT_SECRET=your_super_secret_jwt_key
   ```

### Шаг 4: Применение миграций

```bash
npm run db:migrate
```

### Шаг 5: Запуск сервера

```bash
npm run dev
```

Сервер будет доступен по адресу: `http://localhost:3000`

## API Документация

### Базовый URL

```
http://localhost:3000/api
```

### Аутентификация

#### Регистрация пользователя

```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "Иван Иванов",
  "city": "Москва"
}
```

#### Вход в систему

```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Карточки

#### Получение списка карточек

```http
GET /cards
Authorization: Bearer <token>
```

Параметры запроса:

- `name` - поиск по названию карточки
- `city` - фильтр по городу продавца

#### Создание карточки

```http
POST /cards
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

Поля формы:

- `name` - название карточки
- `condition` - состояние (new/used/damaged)
- `price` - цена в рублях
- `city` - город продавца
- `image` - файл изображения

#### Удаление карточки

```http
DELETE /cards/:id
Authorization: Bearer <token>
```

### Заказы

#### Создание заказа

```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "cardId": 1
}
```

## Стек технологий

### Бэкенд

- Node.js
- Express
- PostgreSQL
- Sequelize
- bcrypt
- jsonwebtoken
- multer
- cors

### Фронтенд (в разработке)

- React
- Vite
- React Router
- Redux

````

---

## Как сохранить:

```powershell
cd C:\Users\Roman\Desktop\MyStudies\ElbrusTryTw\Phase-2\2-weekTwo\3-wednesday\mtg-marketplace
notepad README.md
````

Вставь текст выше → нажми `Ctrl + S` → закрой окно.
