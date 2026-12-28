"""Health check endpoint routes."""

from fastapi import APIRouter, Request

from app.core.config import Settings
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Check API health",
)
async def health_check(request: Request) -> HealthResponse:
    """Return structured liveness metadata for the TaskFlow API."""
    settings: Settings = request.app.state.settings
    return HealthResponse(
        status="healthy",
        app=settings.app_name,
        version=settings.app_version,
    )
