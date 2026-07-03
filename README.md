# Auth API

A REST API for user authentication built with FastAPI, PostgreSQL and JWT. Users can register, log in, and access a protected profile route using an access token. Includes a small HTML/CSS/JS demo page to test the flow visually.

## Features

- User registration with email and password
- Password hashing with bcrypt (passwords are never stored in plain text)
- JWT authentication (access token + refresh token)
- Protected route example (`/auth/me`)
- PostgreSQL for persistent storage, running in Docker
- Auto-generated interactive docs (Swagger UI)
- Demo login/register page served by the API itself

## Tech stack

- Python 3
- FastAPI
- PostgreSQL + SQLAlchemy
- Pydantic
- JWT (python-jose) + Passlib (bcrypt)
- Docker / Docker Compose

## Screenshots

**Login screen**

![Login screen](docs/screenshots/login-empty.png)

**Logged in, viewing the protected profile**

![Logged in](docs/screenshots/login-success.png)

**Invalid credentials**

![Invalid credentials](docs/screenshots/login-error.png)

## Project structure

```
app/
├── main.py          # FastAPI app setup
├── core/            # configuration, security (JWT, hashing), dependencies
├── db/              # database connection (engine, session)
├── models/          # SQLAlchemy models
├── schemas/         # Pydantic schemas (request/response validation)
├── routers/         # API routes
└── services/        # business logic
static/              # demo login/register page (HTML/CSS/JS)
tests/                # automated tests
```

## Getting started

1. Clone the repository and create your own `.env` file:
   ```
   cp .env.example .env
   ```
   Then set a real `SECRET_KEY` in `.env` (any long random string).

2. Start PostgreSQL with Docker:
   ```
   docker compose up -d
   ```

3. Create a virtual environment and install dependencies:
   ```
   python -m venv venv
   venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

4. Run the server:
   ```
   uvicorn app.main:app --reload
   ```

The API will be available at `http://127.0.0.1:8000`.

## API endpoints

| Method | Endpoint         | Description                          | Auth required |
|--------|------------------|---------------------------------------|----------------|
| GET    | `/health`        | Health check                          | No             |
| POST   | `/auth/register` | Create a new user                     | No             |
| POST   | `/auth/login`    | Log in, returns access + refresh tokens | No           |
| GET    | `/auth/me`       | Get the current user's profile        | Yes (Bearer token) |

Interactive docs are available at `/docs`.

## Try it visually

A small demo page is served at `/ui/` — register an account, log in, and fetch your profile from the protected route without needing Postman or the Swagger UI.

## Running tests

```
pytest
```

(Test suite in progress.)
