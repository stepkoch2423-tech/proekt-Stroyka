# ремонтдом

Шаблон платформы для ремонта квартир и домов: каталог услуг, портфолио, форма расчёта, доска тендеров и API для заявок/откликов.

## Что внутри

- `frontend/` — React + TypeScript + Vite, адаптивный публичный интерфейс.
- `backend/Renovation.Api/` — ASP.NET Core 8 Minimal API на C#.
- `docker-compose.yml` — PostgreSQL 16 + API.
- `.circleci/config.yml` — сборка backend и frontend в CircleCI.

## Быстрый запуск API без PostgreSQL

Требуется .NET 8 SDK:

```powershell
dotnet run --project backend/Renovation.Api --urls http://localhost:5180
```

Если `ConnectionStrings__Default` не задан, API автоматически использует EF Core InMemory и seed-данные. Swagger: `http://localhost:5180/swagger`.

## Запуск с PostgreSQL

Требуется Docker Desktop:

```powershell
docker compose up --build
```

API: `http://localhost:5180`, health-check: `http://localhost:5180/health`.

## Запуск frontend

Требуется Node.js 20+ и npm:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`. Для подключения к API можно создать `.env` из `.env.example` и задать `VITE_API_URL=http://localhost:5180`.

## API

| Метод | Endpoint | Назначение |
| --- | --- | --- |
| GET | `/api/services` | каталог услуг, фильтры `category`, `search` |
| GET | `/api/projects` | проекты, фильтр `category` |
| GET | `/api/tenders` | открытые тендеры, фильтры `category`, `status` |
| GET | `/api/tenders/{id}` | детали тендера и отклики |
| POST | `/api/leads` | заявка на консультацию |
| POST | `/api/tenders` | создание тендера |
| POST | `/api/tenders/{id}/bids` | отклик подрядчика |

## Дальнейшее развитие

Публичные DTO и endpoint-группы отделены от EF-сущностей, поэтому следующие модули можно добавлять изолированно: JWT и роли, админ-панель, загрузка медиа в S3, уведомления, онлайн-смета и календарь этапов.
