# Environment Setup Guide

This document describes the target local development runtimes and conventions for **TaskFlow**. During milestone **M1.1 (Repository Foundation)**, no dependencies are installed and no external services are started.

## Supported Runtimes

| Component | Target Version | Notes |
| --- | --- | --- |
| Python | **3.12+** | Required for `backend/` (FastAPI, Pydantic, SQLAlchemy) |
| Node.js | **20 LTS** or **22 LTS** | Required for `frontend/` (Next.js App Router, TypeScript, Tailwind CSS) |
| Package Managers | `pip` (Python), `npm` or `pnpm` (Node.js) | Keep frontend and backend dependencies isolated |
| Containerization (planned) | Docker & Docker Compose | Added in an upcoming infrastructure milestone |

## Environment Configuration

1. Copy `.env.example` to `.env` at the repository root (only when runtime configuration is implemented):
   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **macOS / Linux:**
     ```bash
     cp .env.example .env
     ```
2. Replace all placeholder values in `.env`.
3. Never commit `.env` files — they are excluded by the root `.gitignore`.

## Backend Environment (Python 3.12+)

The backend is intentionally isolated inside `backend/` so it can be developed, tested, and deployed independently.

Verify your Python installation:

```bash
python --version   # Expect 3.12.x or newer (use python3 on some macOS/Linux setups)
```

When backend implementation begins in a later milestone, create and activate a virtual environment inside `backend/`:

- **Windows (PowerShell):**
  ```powershell
  cd backend
  python -m venv .venv
  .\.venv\Scripts\Activate.ps1
  ```
- **macOS / Linux:**
  ```bash
  cd backend
  python3 -m venv .venv
  source .venv/bin/activate
  ```

Dependency manifest: [`backend/requirements.txt`](../backend/requirements.txt).

> **Note:** Do not install backend dependencies during M1.1. Exact dependency versions should be pinned and verified once the runtime and database driver choices are finalized.

## Frontend Environment (Node.js LTS)

The frontend is intentionally isolated inside `frontend/` and will be initialized with Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui in a later milestone.

Verify your Node.js installation:

```bash
node --version   # Expect v20.x or v22.x LTS
npm --version
```

> **Note:** No `package.json` or Next.js application is generated during M1.1. Frontend packages will reside exclusively under `frontend/node_modules/` once scaffolded.

## Independent Maintainability

- **Backend** dependencies, tests, and tooling live under `backend/`.
- **Frontend** dependencies, config, and source code will live under `frontend/`.
- **Infrastructure** assets (such as Docker Compose and service configs) will live under `infrastructure/`.
- Avoid installing project-specific packages globally; prefer `backend/.venv/` for Python and `frontend/node_modules/` for Node.js.
