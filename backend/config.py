from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Ops Intelligence API"
    app_version: str = "1.0.0"
    debug: bool = True

    api_prefix: str = "/api/v1"
    cors_origins: list[str] = ["*"]

    database_url: str = "sqlite+aiosqlite:///./ops_intelligence.db"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
