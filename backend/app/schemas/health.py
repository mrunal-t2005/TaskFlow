"""Pydantic schemas for health and service status responses."""

from typing import Literal

from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Structured response payload for the API health check."""

    status: Literal["healthy"] = "healthy"
    app: str
    version: str
