# React Frontend

React + Vite frontend for the FastAPI internship assignment. It uses Axios for API requests, stores the JWT in local storage, protects the dashboard route, and supports full task CRUD.

## Setup

```cmd
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

Create `frontend/.env` if your backend URL is different:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## Pages

- `/register` - create an account with name, email, password, and role.
- `/login` - login with email and password.
- `/dashboard` - protected task dashboard.

## API Integration

Axios is configured in `src/services/api.js`. It automatically attaches the JWT token from local storage to protected API requests.

## Demo Flow

1. Register the first account as admin.
2. Create, edit, complete, and delete tasks from the dashboard.
3. Logout and register/login as a user.
4. Verify protected dashboard access requires JWT authentication.
