from fastapi import APIRouter, Depends, status

from app.dependencies.auth import get_current_user
from app.schemas.auth import LoginRequest, RegisterRequest
from app.services.auth_service import authenticate_user, build_auth_payload, register_user
from app.utils.responses import success

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", status_code=status.HTTP_201_CREATED, summary="Register a new user")
async def register(payload: RegisterRequest) -> dict:
    user = await register_user(payload)
    return success("Registration successful", build_auth_payload(user))


@router.post("/login", summary="Login and receive a JWT")
async def login(payload: LoginRequest) -> dict:
    user = await authenticate_user(payload)
    return success("Login successful", build_auth_payload(user))


@router.get("/me", summary="Get current authenticated user")
async def me(current_user: dict = Depends(get_current_user)) -> dict:
    return success("Authenticated user fetched", {"user": current_user})
