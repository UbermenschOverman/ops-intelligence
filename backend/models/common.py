from pydantic import BaseModel
from typing import Any, Optional


class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
    code: Optional[str] = None


class Pagination(BaseModel):
    total: int
    page: int = 1
    limit: int = 50


class PaginatedResponse(BaseModel):
    data: list[Any]
    pagination: Pagination
