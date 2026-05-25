from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    rabbitmq_url: str = "amqp://guest:guest@rabbitmq:5672/"
    browse_queue: str = "browse.tasks"
    app_host: str = "0.0.0.0"
    app_port: int = 8000


settings = Settings()
