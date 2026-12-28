"""Root service information endpoint."""

from fastapi import APIRouter, Request

from app.core.config import Settings

router = APIRouter(tags=["root"])


@router.get("/", summary="API service metadata")
async def read_root(request: Request) -> dict[str, str]:
    """Return basic service metadata and navigation paths."""
    settings: Settings = request.app.state.settings
    return {
        "app": settings.app_name,
        "version": settings.app_version,
        "status": "running",
        "health": f"{settings.api_v1_prefix}/health",
        "docs": "/docs",
    }
