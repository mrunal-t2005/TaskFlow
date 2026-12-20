# TaskFlow

TaskFlow is a distributed task scheduling and execution platform designed with a clean, modular monorepo architecture.

> **Status:** Milestone **M1.1 — Repository Foundation**
> This repository currently contains only the initial directory structure, configuration templates, and documentation. Application features, API endpoints, database models/migrations, frontend scaffolding, and infrastructure services will be implemented in subsequent milestones.

## Objectives

- Provide a reliable platform for defining, scheduling, queuing, and monitoring distributed background tasks.
- Enforce clear separation of concerns between the web interface, API layer, domain logic, data persistence, and asynchronous execution workers.
- Maintain a clean, independently maintainable monorepo layout for frontend and backend teams.
- Follow secure-by-default development practices (explicit environment templates, secret exclusion, and reproducible runtime documentation).

## Planned Architecture

```mermaid
flowchart LR
    User["User / Client"] --> Frontend["Frontend\n(Next.js + TypeScript)"]
    Frontend --> Backend["Backend API\n(FastAPI + Pydantic)"]
    Backend --> DB["PostgreSQL\n(SQLAlchemy)"]
    Backend --> Broker["Redis\n(Broker / Result Backend)"]
    Broker --> Workers["Celery Workers\n(Distributed Execution)"]
    Workers --> DB
```

- **Frontend (`frontend/`)**: Web dashboard for managing tasks, schedules, and execution history (planned: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui).
- **Backend (`backend/`)**: REST API and domain layer organized by responsibility:
  - `app/api/` — Route handlers and API router registration.
  - `app/core/` — Configuration, logging, security, and shared utilities.
  - `app/models/` — SQLAlchemy ORM models.
  - `app/schemas/` — Pydantic request/response contracts.
  - `app/services/` — Business logic and orchestration services.
  - `app/main.py` — Application entry point placeholder.
  - `tests/` — Automated backend test suite.
- **Infrastructure (`infrastructure/`)**: Containerization and local service orchestration (planned: Docker Compose for PostgreSQL, Redis, and Celery services).
- **Docs (`docs/`)**: Technical documentation and environment guides.
- **Scripts (`scripts/`)**: Developer and operational helper scripts.
- **CI/CD (`.github/workflows/`)**: Automated lint, test, and build pipelines.

## Technology Stack

### Current Foundation (M1.1)
- Monorepo structure separating `frontend/`, `backend/`, `infrastructure/`, `docs/`, `scripts/`, and `.github/workflows/`.
- Root `.gitignore` covering Python, virtual environments, Node.js, environment files, build artifacts, logs, local runtime files, and IDEs.
- Root `.env.example` with placeholder variables for the backend application, PostgreSQL, Redis, Celery, and frontend API URL.
- Runtime and setup documentation in [`docs/environment-setup.md`](docs/environment-setup.md).

### Planned Stack
| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| **Backend** | Python 3.12+, FastAPI, Pydantic, SQLAlchemy |
| **Infrastructure** | PostgreSQL, Redis, Celery, Docker Compose |

## Repository Structure

```text
TaskFlow/
├── frontend/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── infrastructure/
├── docs/
│   └── environment-setup.md
├── scripts/
├── .github/
│   └── workflows/
├── .gitignore
├── .env.example
└── README.md
```

## Environment & Tooling

See [`docs/environment-setup.md`](docs/environment-setup.md) for Python **3.12+** and Node.js **LTS (20/22)** prerequisites, isolated virtual environment conventions, and `.env` setup instructions.

### Key Guidelines

- **Independent maintainability**: `frontend/` and `backend/` manage their own dependencies, tooling, and test suites independently.
- **Configuration hygiene**: Copy `.env.example` to `.env` for local runs in later milestones. Never commit secrets or `.env` files.
- **Minimal dependencies**: Dependencies are intentionally not installed during M1.1; add only what each milestone requires.

## Roadmap (High Level)

- **M1.1 — Repository Foundation** *(complete)*: Monorepo layout, `.gitignore`, `.env.example`, `README.md`, and environment documentation.
- **Subsequent milestones**: Backend FastAPI bootstrap, database models & migrations (PostgreSQL/SQLAlchemy/Alembic), Redis & Celery worker integration, Docker Compose local environment, Next.js App Router frontend with Tailwind CSS & shadcn/ui, and CI workflows.
