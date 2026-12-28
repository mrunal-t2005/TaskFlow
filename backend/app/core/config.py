"""Environment-based application configuration for TaskFlow."""

from __future__ import annotations

from dataclasses import dataclass
from functools import lru_cache
import os
from pathlib import Path

from dotenv import load_dotenv

REPO_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_ENV_FILE = REPO_ROOT / ".env"

DEFAULT_APP_NAME = "TaskFlow"
DEFAULT_APP_VERSION = "0.1.0"
DEFAULT_APP_ENV = "development"
DEFAULT_API_V1_PREFIX = "/api/v1"
DEFAULT_CORS_ORIGINS = ("http://localhost:3000",)


def _parse_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


def _parse_cors_origins(value: str | None) -> tuple[str, ...]:
    if value is None:
        return DEFAULT_CORS_ORIGINS
    origins = tuple(origin.strip() for origin in value.split(",") if origin.strip())
    return origins


def _normalize_prefix(value: str | None) -> str:
    if not value or not value.strip():
        return DEFAULT_API_V1_PREFIX
    prefix = value.strip()
    if not prefix.startswith("/"):
        prefix = f"/{prefix}"
    return prefix.rstrip("/") or "/"


@dataclass(frozen=True, slots=True)
class Settings:
    """Lightweight runtime settings loaded from environment variables."""

    app_name: str = DEFAULT_APP_NAME
    app_version: str = DEFAULT_APP_VERSION
    app_env: str = DEFAULT_APP_ENV
    app_debug: bool = False
    api_v1_prefix: str = DEFAULT_API_V1_PREFIX
    cors_origins: tuple[str, ...] = DEFAULT_CORS_ORIGINS


def load_settings(env_file: Path | None = DEFAULT_ENV_FILE) -> Settings:
    """Load application settings from the environment and optional `.env` file."""
    if env_file is not None and env_file.is_file():
        load_dotenv(dotenv_path=env_file, override=False)

    return Settings(
        app_name=os.getenv("APP_NAME", DEFAULT_APP_NAME).strip() or DEFAULT_APP_NAME,
        app_version=os.getenv("APP_VERSION", DEFAULT_APP_VERSION).strip() or DEFAULT_APP_VERSION,
        app_env=os.getenv("APP_ENV", DEFAULT_APP_ENV).strip() or DEFAULT_APP_ENV,
        app_debug=_parse_bool(os.getenv("APP_DEBUG"), default=False),
        api_v1_prefix=_normalize_prefix(os.getenv("API_V1_PREFIX")),
        cors_origins=_parse_cors_origins(os.getenv("CORS_ORIGINS")),
    )


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings for the current process."""
    return load_settings()
