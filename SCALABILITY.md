# Scalability Notes

This project uses a modular FastAPI structure where auth, dependencies, middleware, routes, schemas, models, and utilities are separated. New domains can be added as independent route/schema/model modules without changing the existing API surface.

## Current Production Improvements

- API versioning is already present under `/api/v1`.
- Passwords are hashed with bcrypt before persistence.
- JWT authorization is centralized in middleware.
- Admin-only product writes use role-based middleware.
- Public admin bootstrap is limited to the first registered account.
- Pydantic validation and ObjectId checks reduce malformed and unsafe input.
- Rate limiting and Helmet are enabled as default API hardening.
- Swagger and Postman docs make integration easier for frontend and QA users.
- Task ownership keeps normal users scoped to their own data while admins can inspect all tasks.

## Scaling Path

- Add Redis for token deny-list support after logout and caching for frequently requested dashboard data.
- Use a managed MongoDB replica set with indexes for task ownership, timestamps, and common filters.
- Run the API behind a load balancer with multiple stateless FastAPI/Uvicorn containers.
- Move logs to a structured logger such as Pino or Winston and ship them to a central platform.
- Split modules into services only when traffic or team ownership requires it, for example auth service, catalog service, and audit/logging service.
- Add CI checks for linting, tests, and Docker image build validation before deployment.
