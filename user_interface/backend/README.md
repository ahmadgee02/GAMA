# GAMA Backend

FastAPI backend for the GAMA web UI.

**Setup and run instructions live in the root README:** [Part B: Web UI](../../README.md#part-b-web-ui-backend--frontend).

Quick start, from `user_interface/backend` with the root `.venv` active:

```bash
uv run uvicorn src.main:app --reload --port 8000
```

## ⚙️ Environment Variables (`.env`)

Copy `.env.sample` to `.env` and fill in:

```ini
DATABASE_URL="mongodb connection string"
SECRET_KEY="any long random string"
ACCESS_TOKEN_EXPIRE_MINUTES=300
OPENAI_API_KEY="your OpenAI key"
```

## 🗂️ Project Structure

```bash
backend/
├── logs/
├── src/
│   ├── api/
│   │   ├── __init__.py
│   │   ├── agent.py
│   │   ├── auth.py
│   │   ├── chat.py
│   │   ├── IncontextExample.py
│   │   ├── prompt.py
│   │   └── user.py
│   ├── models
│   │   ├── __init__.py
│   │   ├── agent.py
│   │   ├── chat.py
│   │   ├── incontextExample.py
│   │   ├── prompt.py
│   │   └── user.py
│   ├── schemas
│   │   ├── chat.py
│   │   ├── incontextExample.py
│   │   ├── prompt.py
│   │   └── user.py
│   ├── utils
│   │   ├── __init__.py
│   │   ├── jwt_bearer.py
│   │   ├── jwt_handler.py
│   │   └── socket_connection.py
│   ├── __init__.py
│   ├── config.py
│   ├── database.py
│   ├── logger.py
│   ├── main.py
│   ├── session_store.py
│   ├── setup.py
├── .env
├── .env.sample
└── .gitignore
```
