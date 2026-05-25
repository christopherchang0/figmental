from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    supabase_url: str
    supabase_service_role_key: str

    anthropic_api_key: str = ""
    openai_api_key: str = ""
    cohere_api_key: str = ""

    embedding_provider: str = "openai"   # 'openai' | 'cohere'
    llm_provider: str = "claude"         # 'claude' | 'openai'
    rag_top_k: int = 5


settings = Settings()
