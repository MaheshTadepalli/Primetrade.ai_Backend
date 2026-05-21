# Full-Stack Backend Internship Assignment

Complete internship assignment project with a FastAPI backend, React + Vite frontend, MongoDB database, JWT authentication, role-based access control, task CRUD, Swagger docs, Postman examples, Docker support, and clean scalable structure.

## Tech Stack

- Backend: Python, FastAPI, Motor, MongoDB
- Frontend: React, Vite, Axios, React Router
- Auth: JWT bearer tokens, bcrypt password hashing
- Docs: FastAPI Swagger UI and Postman collection
- Deployment helper: Dockerfile and Docker Compose

## Project Structure

```txt
backend/
  app/
    main.py
    database.py
    config.py
    auth/
    dependencies/
    middleware/
    models/
    routes/
    schemas/
    utils/
  requirements.txt
  .env.example
  Dockerfile
  postman_collection.json
  README.md

frontend/
  src/
    pages/
    components/
    services/
    context/
    hooks/
    App.jsx
  package.json
  vite.config.js
  README.md
```

## Run MongoDB

From the project root:

```cmd
docker compose up mongo
```

Leave this terminal running. If you already have MongoDB installed locally, make sure it is available at `mongodb://127.0.0.1:27017`.

## Run Backend

Open a second terminal:

```cmd
cd backend
py -m venv .venv
py -m pip --python .venv install pip
py -m pip --python .venv install -r requirements.txt
copy .env.example .env
.venv\Scripts\uvicorn.exe app.main:app --reload --port 5000
```

Backend URLs:

- API: `http://localhost:5000`
- Swagger: `http://localhost:5000/docs`
- Swagger redirect: `http://localhost:5000/api-docs`
- Health: `http://localhost:5000/health`

## Run Frontend

Open a third terminal:

```cmd
cd frontend
npm install
npm run dev
```

Frontend URL:

```txt
http://localhost:5173
```

## API Routes

| Method | Route | Access |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/me` | Authenticated |
| GET | `/api/v1/admin/stats` | Admin |
| POST | `/api/v1/tasks` | Authenticated |
| GET | `/api/v1/tasks` | Authenticated |
| GET | `/api/v1/tasks/{id}` | Task owner or admin |
| PUT | `/api/v1/tasks/{id}` | Task owner or admin |
| DELETE | `/api/v1/tasks/{id}` | Task owner or admin |

## Demo Flow

1. Register the first account as `admin`.
2. Create, edit, complete, and delete tasks from the dashboard.
3. Logout and register another user.
4. Confirm JWT-protected dashboard access and user-specific task visibility.
5. Visit `http://localhost:5000/docs` to test APIs directly.

## Security And Scalability Notes

- Passwords are hashed with bcrypt.
- JWT validation is centralized in dependencies.
- Admin-only access is enforced through role checks.
- Pydantic schemas validate and sanitize request payloads.
- MongoDB ObjectIds are validated before database operations.
- Request logging middleware records method, path, status, and latency.
- API versioning is under `/api/v1`.
- The structure is modular so new domains can be added under routes, schemas, models, and services.

See [SCALABILITY.md](SCALABILITY.md) for more notes.
