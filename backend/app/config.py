from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    mongodb_uri: str
    mongodb_db_name: str = "voice_orchestrator"

    vapi_api_key: str
    vapi_assistant_id: str
    vapi_phone_number_id: str

    anthropic_api_key: str

    public_base_url: str = "http://localhost:8080"
    vapi_webhook_secret: str = "dev-secret"


settings = Settings()
