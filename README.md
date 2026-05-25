# HomeOffer — тестовое задание

Монорепозиторий с двумя частями:

1. **Frontend** — Formik + Yup + Chakra UI: привязка полей к контексту формы и форма объявления о недвижимости.
2. **Backend** — FastAPI `POST /browse` → RabbitMQ → Selenium Grid consumer (логирует HTML страницы Авито).

## Быстрый старт

### Часть 2: Docker (API + очередь + Selenium)

```bash
docker compose up --build
```

Публичный порт: **8000** (только сервис `api`). RabbitMQ, Selenium Hub, Chrome Node и consumer доступны только внутри сети Docker.

Проверка API:

```bash
curl -X POST http://localhost:8000/browse \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.avito.ru/moskva/kvartiry"}'
```

Логи consumer с HTML:

```bash
docker compose logs -f consumer
```

Документация OpenAPI: http://localhost:8000/docs

### Часть 1: Frontend

```bash
cd frontend
npm install
npm run dev
```

Откройте http://localhost:5173

## Архитектура (часть 2)

```mermaid
flowchart LR
  Client -->|POST /browse| API
  API -->|publish JSON| RabbitMQ
  RabbitMQ --> Consumer
  Consumer -->|WebDriver Remote| SeleniumHub
  SeleniumHub --> ChromeNode
  Consumer -->|page_source| Logs
```

## Часть 1: привязка полей к Formik

Идея: обёртка `<FormField name="fieldName">` задаёт имя поля через React Context. Компоненты `Radio`, `Checkbox`, `TextInput`, `NumberInput` внутри вызывают `useFormikControl()` и сами подключают `value` / `onChange` / `onBlur` / ошибки.

**Минимальное использование (без ручных обработчиков):**

```tsx
<FormField name="dealType">
  <RadioGroup legend="Тип сделки">
    <Radio value="sale" label="Продажа" />
    <Radio value="rent" label="Аренда" />
  </RadioGroup>
</FormField>

<FormField name="hasBalcony">
  <Checkbox label="Есть балкон" />
</FormField>
```

Ключевые файлы:

| Файл | Назначение |
|------|------------|
| `frontend/src/formik/FormFieldContext.tsx` | Context с именем поля |
| `frontend/src/formik/useFormikControl.ts` | Общая логика `useField` |
| `frontend/src/components/Radio.tsx` | Radio + RadioGroup |
| `frontend/src/components/Checkbox.tsx` | Checkbox |
| `frontend/src/validation/yupLocale.ts` | Глобальные тексты required/min/max |
| `frontend/src/validation/moreThanSumOfFields.ts` | Кастомное правило Yup |
| `frontend/src/validation/listingSchema.ts` | Схема формы объявления |

### Глобальные и локальные сообщения Yup

- **Глобально** (`yupLocale.ts`): «Поле обязательно…», min, max.
- **Локально** (`listingSchema.ts`): правило `moreThanSumOfFields` для поля `square`.

Опциональное правило:

```ts
Yup.number().moreThanSumOfFields(["kitchenSquare", "livingSquare"], "Общая площадь должна быть больше суммы жилой площади и площади кухни")
```

## Структура репозитория

```
├── frontend/          # React + Formik + Yup + Chakra UI
├── backend/           # FastAPI, публикация в RabbitMQ
├── consumer/          # Python + pika + Selenium Remote
└── docker-compose.yml
```

## Устранение неполадок

**`Failed to export spans ... localhost:4317`** — Selenium Grid пытается отправить OpenTelemetry-трейсы в коллектор, которого нет в compose. В `docker-compose.yml` для `selenium-hub` и `chrome` задано `SE_ENABLE_TRACING=false`. После изменения пересоздайте контейнеры:

```bash
docker compose up -d --force-recreate selenium-hub chrome
```

## Переменные окружения (backend / consumer)

| Переменная | По умолчанию | Описание |
|------------|--------------|----------|
| `RABBITMQ_URL` | `amqp://guest:guest@rabbitmq:5672/` | Брокер |
| `BROWSE_QUEUE` | `browse.tasks` | Имя очереди |
| `SELENIUM_HUB_URL` | `http://selenium-hub:4444/wd/hub` | Hub для consumer |

## Публикация на GitHub

```bash
git init
git remote add origin <your-repo-url>
# коммиты уже разбиты по логическим шагам — см. git log
git push -u origin main
```
