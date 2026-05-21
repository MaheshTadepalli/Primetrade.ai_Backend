from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "FastAPI Internship Assignment"
    app_env: str = "development"
    port: int = 5000
    mongo_uri: str = "mongodb://127.0.0.1:27017/fastapi_internship_assignment"
    jwt_secret: str = "replace_with_a_long_random_secret"
    jwt_algorithm: str = "HS256"
    jwt_expires_in_minutes: int = 1440
    client_origin: str = "http://localhost:5173"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
