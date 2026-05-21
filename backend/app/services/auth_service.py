from datetime import datetime, timezone

from fastapi import HTTPException, status

from app.auth.jwt_handler import create_access_token
from app.auth.password import hash_password, verify_password
from app.database import get_database
from app.schemas.auth import LoginRequest, RegisterRequest
from app.utils.serializers import serialize_user


def build_auth_payload(user: dict) -> dict:
    serialized_user = serialize_user(user)
    return {
        "token": create_access_token(serialized_user["id"], serialized_user["role"]),
        "user": serialized_user,
    }


async def register_user(payload: RegisterRequest) -> dict:
    db = get_database()
    existing_user = await db.users.find_one({"email": payload.email.lower()})
    if existing_user:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email is already registered")

    user_count = await db.users.count_documents({})
    assigned_role = "admin" if user_count == 0 and payload.role == "admin" else "user"
    now = datetime.now(timezone.utc)
    user = {
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "password": hash_password(payload.password),
        "role": assigned_role,
        "created_at": now,
        "updated_at": now,
    }
    result = await db.users.insert_one(user)
    user["_id"] = result.inserted_id
    return user


async def authenticate_user(payload: LoginRequest) -> dict:
    user = await get_database().users.find_one({"email": payload.email.lower()})
    if not user or not verify_password(payload.password, user["password"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    return user
