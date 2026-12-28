"""Automated tests for the TaskFlow FastAPI foundation."""

from fastapi.testclient import TestClient
import pytest

from app.core.config import Settings, load_settings
from app.main import app, create_app

client = TestClient(app)


def test_root_endpoint_returns_service_metadata() -> None:
    response = client.get("/")

    assert response.status_code == 200
    payload = response.json()
    assert payload == {
        "app": "TaskFlow",
        "version": "0.1.0",
        "status": "running",
        "health": "/api/v1/health",
        "docs": "/docs",
    }


def test_health_endpoint_returns_200() -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200


def test_health_endpoint_response_structure() -> None:
    response = client.get("/api/v1/health")
    payload = response.json()

    assert set(payload.keys()) == {"status", "app", "version"}
    assert payload == {
        "status": "healthy",
        "app": "TaskFlow",
        "version": "0.1.0",
    }


def test_cors_allows_only_configured_origins() -> None:
    configured_app = create_app(
        Settings(cors_origins=("http://localhost:3000", "http://127.0.0.1:3000"))
    )
    cors_client = TestClient(configured_app)

    allowed_response = cors_client.get(
        "/api/v1/health",
        headers={"Origin": "http://localhost:3000"},
    )
    assert allowed_response.status_code == 200
    assert (
        allowed_response.headers.get("access-control-allow-origin")
        == "http://localhost:3000"
    )

    disallowed_response = cors_client.get(
        "/api/v1/health",
        headers={"Origin": "https://untrusted.example.com"},
    )
    assert disallowed_response.status_code == 200
    assert "access-control-allow-origin" not in disallowed_response.headers


def test_settings_loads_environment_overrides(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("APP_NAME", "TaskFlow Custom")
    monkeypatch.setenv("APP_VERSION", "0.2.0")
    monkeypatch.setenv("APP_ENV", "testing")
    monkeypatch.setenv("APP_DEBUG", "true")
    monkeypatch.setenv("API_V1_PREFIX", "api/v2/")
    monkeypatch.setenv("CORS_ORIGINS", " http://localhost:3000 , http://localhost:3001 ")

    settings = load_settings(env_file=None)

    assert settings.app_name == "TaskFlow Custom"
    assert settings.app_version == "0.2.0"
    assert settings.app_env == "testing"
    assert settings.app_debug is True
    assert settings.api_v1_prefix == "/api/v2"
    assert settings.cors_origins == ("http://localhost:3000", "http://localhost:3001")


def test_settings_empty_cors_origins_disables_cross_origin_list(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("CORS_ORIGINS", "   ")

    settings = load_settings(env_file=None)

    assert settings.cors_origins == ()
