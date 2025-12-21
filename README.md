# PageTZ React MUI

React приложение для формы вывода средств, построенное на TypeScript и Material-UI.

## 📋 Описание

Приложение представляет собой интерфейс для вывода средств с возможностью выбора способа вывода, банка, ввода сумм и реквизитов. Проект использует компонентный подход с абстракцией конфигурации для максимальной гибкости.

## 🚀 Технологии

- **React** 18.2.0
- **TypeScript** 4.9.5
- **Material-UI (MUI)** 5.13.0
- **Emotion** 11.11.0 (для стилизации MUI)
- **React Scripts** 5.0.1

## 📦 Установка

1. Клонируйте репозиторий:

```bash
git clone <repository-url>
cd pagetz-react-mui
```

2. Установите зависимости:

```bash
pnpm install
```

или

```bash
npm install
```

## 🏃 Запуск

### Разработка

```bash
pnpm start
```

Приложение будет доступно по адресу `http://localhost:3000`

### Сборка

```bash
pnpm build
```

### Тестирование

```bash
pnpm test
```

## 📁 Структура проекта

```
src/
├── components/          # React компоненты
│   ├── AmountCard/      # Карточка с суммой и кнопками +/-
│   ├── AmountsSection/  # Секция объемов (отдаете/получаете)
│   ├── BankCard/        # Карточка банка
│   ├── DetailField/     # Поле ввода с иконкой редактирования
│   ├── ProgressRow/     # Строка прогресс-баров
│   ├── RequisitesSection/    # Секция реквизитов
│   ├── RequisiteTypeSelector/ # Селектор типа реквизитов
│   ├── WithdrawalMethodSection/ # Секция способа вывода
│   └── WithdrawalMethodSelector/ # Селектор способа вывода
├── model/               # Типы и модели данных
│   └── types.ts         # Общие типы приложения
├── styles/              # Стили и переменные
│   ├── variables.ts     # TypeScript переменные дизайн-системы
│   └── variables.css    # CSS переменные
├── App.tsx              # Главный компонент приложения
├── App.css              # Глобальные стили
├── theme.ts             # Конфигурация темы Material-UI
└── index.tsx            # Точка входа приложения
```

## 🎨 Дизайн-система

Проект использует централизованную систему дизайна, определенную в `src/styles/variables.ts` и `src/styles/variables.css`:

- **Цвета**: Primary (черный), Secondary (желтый), фоны, тексты, границы
- **Типографика**: SF Pro Text (кастомные шрифты)
- **Отступы**: Единая система spacing
- **Радиусы**: Скругления для карточек, кнопок, прогресс-баров
- **Тени**: Тени для карточек

Все стили применяются через тему Material-UI в `src/theme.ts`.

## 🧩 Основные компоненты

### WithdrawalMethodSection

Секция выбора способа вывода средств:

- **Банки** - выбор банка из списка
- **Наличные** - вывод наличными
- **Курьер** - доставка курьером

### AmountsSection

Секция ввода сумм с конфигурацией через объект:

- Поддержка нескольких полей (отдаете/получаете)
- Кнопки увеличения/уменьшения суммы
- Прогресс-бар с настраиваемыми сегментами
- Метки прогресс-бара (min, 50%, 75%, max)

**Пример использования:**

```typescript
<AmountsSection
  config={{
    fields: [
      {
        id: "give",
        label: "Отдаете (лот 1000)",
        currency: "Ethereum, ETH",
        amount: "1 300.00000",
        selected: true,
        onDecrease: handleDecrease,
        onIncrease: handleIncrease,
      },
      // ...
    ],
    progress: {
      bars: [
        { value: 100, color: "#0c0c0d" },
        { value: 50, color: "#161616" },
        // ...
      ],
      labels: ["min", "50%", "75%", "max"],
    },
  }}
/>
```

### RequisitesSection

Секция ввода реквизитов:

- Выбор типа реквизитов (номер карты / номер договора)
- Поля ввода: номер карты, ФИО владельца, адрес
- Чекбокс "Сохранить реквизиты"

## 🔧 Архитектура

### Принципы

1. **Абстракция через конфигурацию**: Компоненты принимают объекты конфигурации вместо множества отдельных пропсов
2. **Типизация**: Полная типизация TypeScript для всех компонентов и данных
3. **Централизованная стилизация**: Стили через тему MUI и CSS переменные
4. **Компонентный подход**: Модульная структура с переиспользуемыми компонентами

### Стилизация

- **Тема MUI**: Основные стили компонентов через `theme.ts`
- **CSS классы**: Для специфичных стилей через `className`
- **sx prop**: Используется минимально, только для стилизации лейаута
- **CSS переменные**: Для глобальных значений в `variables.css`

## 📝 Типы данных

### WithdrawalMethod

```typescript
type WithdrawalMethod = "banks" | "cash" | "courier";
```

### RequisiteType

```typescript
type RequisiteType = "card" | "contract";
```

### BankCardProps

```typescript
interface BankCardProps {
  bankName: string;
  exchangeRate: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}
```

### AmountsSectionConfig

```typescript
interface AmountsSectionConfig {
  fields: AmountFieldConfig[];
  progress?: ProgressConfig;
}
```

## 🎯 Особенности

- ✅ Полная типизация TypeScript
- ✅ Адаптивный дизайн
- ✅ Кастомные шрифты SF Pro Text
- ✅ Гибкая конфигурация компонентов
- ✅ Централизованная система дизайна
- ✅ Модульная архитектура

## 🔨 Разработка

### Добавление нового компонента

1. Создайте папку в `src/components/`
2. Создайте файлы:
   - `ComponentName.tsx` - компонент
   - `types.ts` - типы
   - `index.ts` - экспорты
3. Добавьте стили в `theme.ts` при необходимости
4. Используйте типы из `src/model/types.ts` для общих интерфейсов

### Работа со стилями

- Глобальные переменные: `src/styles/variables.ts` и `variables.css`
- Стили компонентов MUI: `src/theme.ts`
- Специфичные стили: `src/App.css` или CSS классы

## 📄 Лицензия

Private project

## 👥 Авторы

Разработано для PageTZ
