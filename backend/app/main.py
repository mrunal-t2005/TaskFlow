"""TaskFlow FastAPI application factory and entry point."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.root import router as root_router
from app.api.v1.router import api_router as api_v1_router
from app.core.config import Settings, get_settings


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure the TaskFlow FastAPI application."""
    active_settings = settings if settings is not None else get_settings()

    application = FastAPI(
        title=active_settings.app_name,
        version=active_settings.app_version,
        description="Distributed task scheduling and execution platform API.",
        debug=active_settings.app_debug,
    )
    application.state.settings = active_settings

    allow_origins = list(active_settings.cors_origins)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=allow_origins,
        allow_credentials="*" not in allow_origins,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    application.include_router(root_router)
    application.include_router(api_v1_router, prefix=active_settings.api_v1_prefix)

    return application


app = create_app()
