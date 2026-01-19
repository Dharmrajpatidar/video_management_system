from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    TZ: str = "Asia/Kolkata"

settings = Settings()
