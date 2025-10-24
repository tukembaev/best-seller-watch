# Best Seller Watch - E-commerce Platform

Полнофункциональный интернет-магазин на Next.js с App Router, TypeScript, TailwindCSS и shadcn/ui.

## Технологии

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **Internationalization**: next-intl (ru, en, hi)
- **HTTP Client**: Axios
- **Database**: Prisma ORM + PostgreSQL
- **Theme**: next-themes (light/dark mode)

## Структура проекта

```
best-seller-watch/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Локализованные маршруты
│   │   ├── page.tsx       # Главная страница
│   │   ├── shop/          # Магазин
│   │   ├── categories/    # Категории
│   │   ├── brands/        # Бренды
│   │   ├── product/[id]/  # Страница товара
│   │   ├── cart/          # Корзина
│   │   ├── about/         # О нас
│   │   ├── contact/       # Контакты
│   │   ├── blog/          # Блог
│   │   ├── faq/           # FAQ
│   │   ├── delivery/      # Доставка
│   │   ├── payment/       # Оплата
│   │   ├── profile/       # Профиль
│   │   ├── orders/        # Заказы
│   │   ├── admin/         # Админ панель
│   │   └── login/         # Авторизация
│   └── globals.css        # Глобальные стили
├── components/            # React компоненты
│   ├── ui/               # shadcn/ui компоненты
│   ├── layout/           # Layout компоненты
│   │   ├── header.tsx    # Шапка сайта
│   │   └── footer.tsx    # Подвал сайта
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── features/             # Бизнес-логика (будет добавлено)
├── lib/                  # Утилиты
│   ├── utils.ts         # Общие функции
│   ├── axios.ts         # Axios instance
│   └── prisma.ts        # Prisma client
├── types/               # TypeScript типы
│   ├── product.ts
│   ├── user.ts
│   ├── order.ts
│   └── cart.ts
├── messages/            # Переводы
│   ├── ru.json
│   ├── en.json
│   └── hi.json
└── prisma/
    └── schema.prisma    # Prisma схема (будет добавлено)
```

## Установка

1. **Клонируйте репозиторий**
   ```bash
   git clone <repository-url>
   cd best-seller-watch
   ```

2. **Установите зависимости**
   ```bash
   npm install
   ```

3. **Настройте переменные окружения**
   ```bash
   cp .env.example .env
   ```
   
   Отредактируйте `.env` файл:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce?schema=public"
   NEXT_PUBLIC_API_URL="http://localhost:3000/api"
   ```

4. **Запустите проект**
   ```bash
   npm run dev
   ```

5. **Откройте браузер**
   ```
   http://localhost:3000/ru
   http://localhost:3000/en
   http://localhost:3000/hi
   ```

## Доступные языки

- 🇷🇺 Русский (ru) - по умолчанию
- 🇬🇧 English (en)
- 🇮🇳 हिन्दी (hi)

## Функционал

### Реализовано
- ✅ Настройка Next.js с App Router
- ✅ TypeScript конфигурация
- ✅ TailwindCSS с темной/светлой темой
- ✅ shadcn/ui компоненты
- ✅ Интернационализация (3 языка)
- ✅ Layout с Header и Footer
- ✅ Навигационное меню
- ✅ Переключатель темы
- ✅ Структура всех страниц (placeholder)
- ✅ TypeScript типы для будущих моделей

### В разработке
- ⏳ Бизнес-логика страниц
- ⏳ API endpoints
- ⏳ Prisma схема и миграции
- ⏳ Аутентификация
- ⏳ Работа с корзиной
- ⏳ Оформление заказов
- ⏳ Админ панель

## Команды

```bash
# Разработка
npm run dev

# Сборка
npm run build

# Запуск production
npm run start

# Линтинг
npm run lint

# Prisma (когда будет настроена БД)
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

## Следующие шаги

1. Настроить PostgreSQL и запустить Prisma миграции
2. Создать API endpoints для CRUD операций
3. Разработать UI для страниц с реальными данными
4. Добавить аутентификацию
5. Реализовать функционал корзины
6. Создать админ панель

## Лицензия

Proprietary

