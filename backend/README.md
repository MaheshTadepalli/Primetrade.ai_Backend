# FastAPI Backend

Production-style FastAPI REST API with JWT authentication, role-based access control, MongoDB persistence, task CRUD, structured error responses, request logging, CORS, Swagger docs, and Docker support.

## Setup

```cmd
cd backend
py -m venv .venv
py -m pip --python .venv install pip
py -m pip --python .venv install -r requirements.txt
copy .env.example .env
.venv\Scripts\uvicorn.exe app.main:app --reload --port 5000
```

MongoDB must be running locally at `mongodb://127.0.0.1:27017`, or update `MONGO_URI` in `.env`.

## Environment Variables

```env
APP_NAME=FastAPI Internship Assignment
APP_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fastapi_internship_assignment
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN_MINUTES=1440
CLIENT_ORIGIN=http://localhost:5173
```

## Run With Docker

From the project root:

```cmd
docker compose up --build
```

## API Docs

- Swagger: `http://localhost:5000/docs`
- Swagger redirect: `http://localhost:5000/api-docs`
- Health: `http://localhost:5000/health`

## API Routes

| Method | Route | Access |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/me` | Authenticated |
| GET | `/api/v1/admin/stats` | Admin |
| POST | `/api/v1/tasks` | Authenticated |
| GET | `/api/v1/tasks` | Authenticated |
| GET | `/api/v1/tasks/{id}` | Authenticated owner/admin |
| PUT | `/api/v1/tasks/{id}` | Authenticated owner/admin |
| DELETE | `/api/v1/tasks/{id}` | Authenticated owner/admin |

## Example Requests

Register:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "password123",
  "role": "admin"
}
```

Create task:

```json
{
  "title": "Prepare assignment README",
  "description": "Document setup steps and API usage.",
  "completed": false
}
```

The first registered account can become `admin`; later public registrations are normal users.

## Postman

Import `backend/postman_collection.json`.
