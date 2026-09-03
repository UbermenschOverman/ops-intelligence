from fastapi import Request
from fastapi.responses import JSONResponse
from models.common import ErrorResponse


class AppException(Exception):
    def __init__(self, message: str, code: str | None = None, status_code: int = 400):
        self.message = message
        self.code = code
        self.status_code = status_code


async def app_exception_handler(request: Request, exc: AppException):
    return JSONResponse(
        status_code=exc.status_code,
        content=ErrorResponse(
            error=exc.message,
            code=exc.code,
        ).model_dump(),
    )


async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content=ErrorResponse(
            error="Internal server error",
            code="INTERNAL_ERROR",
            detail=str(exc) if __debug__ else None,
        ).model_dump(),
    )
