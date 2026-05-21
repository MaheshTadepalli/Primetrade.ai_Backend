from fastapi import APIRouter, Depends

from app.dependencies.auth import get_current_user, require_admin
from app.utils.responses import success

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/stats", summary="Admin-only route example")
async def admin_stats(current_user: dict = Depends(get_current_user)) -> dict:
    require_admin(current_user)
    return success("Admin route accessed", {"admin": current_user})
