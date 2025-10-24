# Home Page Components

Структура компонентов главной страницы (HomePage)

## 📁 Структура

```
features/home/
├── hero/
│   ├── HeroSection.tsx      # Главный hero компонент
│   ├── hero-badge.tsx        # Badge "New onboarding experience"
│   ├── hero-content.tsx      # Заголовок, описание и CTA кнопки
│   └── index.ts              # Экспорты для упрощения импортов
└── README.md
```

## 🎯 Компоненты

### HeroSection
Главный hero блок страницы с адаптивным фоном.

**Особенности:**
- Полноэкранная секция (90vh)
- Адаптивный фон с gradient
- Grid pattern overlay
- Подготовлено место для background изображения
- Плавные анимации появления контента

**Использование:**
```tsx
import { HeroSection } from '@/features/home/hero';

<HeroSection />
```

### HeroBadge
Бейдж с текстом и иконкой стрелки.

**Props:**
- `text: string` - Текст бейджа
- `href?: string` - Ссылка (по умолчанию '#')

**Особенности:**
- Анимация стрелки при наведении
- Backdrop blur эффект
- Полностью адаптивный

### HeroContent
Контент hero секции: заголовок, описание и кнопки действий.

**Props:**
- `title: string` - Главный заголовок
- `description: string` - Описание
- `primaryButtonText: string` - Текст основной кнопки
- `primaryButtonHref: string` - Ссылка основной кнопки
- `secondaryButtonText: string` - Текст второй кнопки
- `secondaryButtonHref: string` - Ссылка второй кнопки

**Особенности:**
- Адаптивная типографика
- Две CTA кнопки с разными стилями
- Анимация стрелки на второй кнопке

## 🎨 Стилизация

Компоненты используют:
- Tailwind CSS для стилей
- CSS Custom Properties для темизации
- Custom animations из globals.css
- shadcn/ui компоненты (Button)

## 🔄 Будущие улучшения

- [ ] Добавить background изображение
- [ ] Добавить mockup изображение справа
- [ ] Интернационализация текстов через next-intl
- [ ] Добавить параллакс эффект

