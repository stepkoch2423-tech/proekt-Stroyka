# РемонтДом Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a runnable renovation-services website template with a React frontend, ASP.NET Core API, PostgreSQL persistence, seed data, Docker Compose, and CircleCI validation.

**Architecture:** Keep the public experience in `frontend/` and business/API concerns in `backend/`. The API owns validation and persistence through EF Core; the frontend consumes REST endpoints and has a resilient demo fallback for local preview without a running database.

**Tech Stack:** ASP.NET Core 8, C#, Entity Framework Core, PostgreSQL, React 18, TypeScript, Vite, plain CSS, Docker Compose, CircleCI.

**Spec:** `docs/superpowers/specs/2026-12-14-remont-platform-design.md`

## Global Constraints

- Use `#f7f4ef` background, `#1d2925` text, `#e65f3d` accent and green support tones.
- Support widths from 320px upward without horizontal overflow.
- Keep API DTOs separate from EF entities and use Problem Details for validation errors.
- Seed services, projects and an open tender so the first local run is populated.
- Keep public GET/POST flows available without authentication; leave roles/JWT extension points explicit.

---

### Task 1: Scaffold repository and shared project configuration

**Files:**
- Create: `.gitignore`, `README.md`, `.env.example`
- Create: `backend/Renovation.Api/Renovation.Api.csproj`, `backend/Renovation.Api/Program.cs`
- Create: `frontend/package.json`, `frontend/tsconfig.json`, `frontend/vite.config.ts`, `frontend/index.html`

**Interfaces:**
- Produces the `dotnet run --project backend/Renovation.Api` API entrypoint and `npm run dev` frontend entrypoint.

- [ ] Add ignore rules for .NET, Node, Vite, environment files and local database volumes.
- [ ] Add README sections for local prerequisites, Docker start, API endpoints, frontend commands and architecture.
- [ ] Create a minimal .NET 8 API with Swagger and `/health` returning JSON status.
- [ ] Create a Vite React TypeScript app with scripts `dev`, `build`, `preview` and `test`.
- [ ] Run `dotnet build backend/Renovation.Api` and `npm install --package-lock-only`.

### Task 2: Implement persistence, domain models, and REST API

**Files:**
- Create: `backend/Renovation.Api/Data/AppDbContext.cs`, `backend/Renovation.Api/Data/SeedData.cs`
- Create: `backend/Renovation.Api/Models/*.cs`
- Create: `backend/Renovation.Api/Contracts/*.cs`
- Create: `backend/Renovation.Api/Endpoints/*.cs`
- Modify: `backend/Renovation.Api/Program.cs`, `backend/Renovation.Api/Renovation.Api.csproj`

**Interfaces:**
- `GET /api/services`, `GET /api/services/{slug}`, `GET /api/projects`, `GET /api/tenders`, `GET /api/tenders/{id}`.
- `POST /api/tenders`, `POST /api/tenders/{id}/bids`, `POST /api/leads`.
- JSON DTOs match the spec and validation failures use `Results.ValidationProblem`.

- [ ] Add EF Core and Npgsql dependencies.
- [ ] Define entities, enum statuses and a DbContext with indexes for service slug, tender status and creation dates.
- [ ] Add DTO records with DataAnnotations for required text, email, ranges and deadlines.
- [ ] Add deterministic seed data for six services, three projects and two tenders.
- [ ] Map endpoints with filtering, eager-loaded tender bids, validation and 404 handling.
- [ ] Add `EnsureCreated` for zero-friction local demo startup and document the migration path for production.
- [ ] Run `dotnet build` and exercise `/health` with a local in-memory or configured database.

### Task 3: Build frontend visual system and public pages

**Files:**
- Create: `frontend/src/main.tsx`, `frontend/src/App.tsx`, `frontend/src/api.ts`
- Create: `frontend/src/data/demoData.ts`, `frontend/src/types.ts`
- Create: `frontend/src/styles.css`
- Create: `frontend/src/components/*.tsx`

**Interfaces:**
- `api.ts` exposes typed `getServices`, `getProjects`, `getTenders`, `createLead`, and `createTender` functions.
- Forms return `Promise<void>` and render loading, success and error states.

- [ ] Implement typed API client using `VITE_API_URL` and fallback to demo data for GET requests when the API is unavailable.
- [ ] Build header, hero calculator form, services grid, project cards, process section, tender preview, testimonials and footer.
- [ ] Add service and tender filters with accessible native controls.
- [ ] Add lead form and tender form connected to API functions.
- [ ] Add responsive CSS, focus states, reduced-motion support and decorative image fallbacks.
- [ ] Run `npm run build` and verify no TypeScript errors.

### Task 4: Add local infrastructure and CI

**Files:**
- Create: `docker-compose.yml`, `backend/Renovation.Api/Dockerfile`, `frontend/Dockerfile`
- Create: `.circleci/config.yml`

**Interfaces:**
- `docker compose up --build` starts PostgreSQL and the API on port 5180.
- CircleCI jobs run backend restore/build/test and frontend npm install/build.

- [ ] Configure PostgreSQL 16 with a named volume and healthcheck.
- [ ] Configure API connection string through `ConnectionStrings__Default`.
- [ ] Add a multi-stage API Dockerfile and a static frontend Dockerfile.
- [ ] Add CircleCI `dotnet` and `node` jobs with cache keys derived from lockfiles/project files.
- [ ] Add a workflow that runs both jobs on every branch and pull request.
- [ ] Validate YAML shape with an available local parser or CircleCI CLI if installed.

### Task 5: Verify, preview, and document extension points

**Files:**
- Modify: `README.md`
- Create: `backend/Renovation.Api.Tests/Renovation.Api.Tests.csproj`, `backend/Renovation.Api.Tests/HealthTests.cs`

- [ ] Add a focused API test for the health endpoint and at least one validation path.
- [ ] Run the full backend build/test and frontend build commands fresh.
- [ ] Start the frontend preview server and inspect the rendered page in the browser at desktop and narrow widths.
- [ ] Check the main form interaction and confirm graceful API-unavailable fallback.
- [ ] Update README with exact commands, ports and next extension points.
- [ ] Review the diff for secrets, placeholders and generated artifacts before committing.

