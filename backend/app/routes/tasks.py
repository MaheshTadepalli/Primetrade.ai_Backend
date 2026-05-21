from fastapi import APIRouter, Depends, Query, status

from app.dependencies.auth import get_current_user
from app.schemas.task import TaskCreate, TaskUpdate
from app.services.task_service import (
    create_task_for_user,
    delete_task_for_user,
    get_task_for_user,
    list_tasks_for_user,
    update_task_for_user,
)
from app.utils.responses import success

router = APIRouter(prefix="/tasks", tags=["Tasks"])


@router.post("", status_code=status.HTTP_201_CREATED, summary="Create a task")
@router.post("/", status_code=status.HTTP_201_CREATED, include_in_schema=False)
async def create_task(payload: TaskCreate, current_user: dict = Depends(get_current_user)) -> dict:
    task = await create_task_for_user(payload, current_user)
    return success("Task created", {"task": task})


@router.get("", summary="List tasks")
@router.get("/", include_in_schema=False)
async def list_tasks(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    current_user: dict = Depends(get_current_user),
) -> dict:
    return success("Tasks fetched", await list_tasks_for_user(page, limit, current_user))


@router.get("/{task_id}", summary="Get a task by id")
async def get_task(task_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    task = await get_task_for_user(task_id, current_user)
    return success("Task fetched", {"task": task})


@router.put("/{task_id}", summary="Update a task")
async def update_task(task_id: str, payload: TaskUpdate, current_user: dict = Depends(get_current_user)) -> dict:
    task = await update_task_for_user(task_id, payload, current_user)
    return success("Task updated", {"task": task})


@router.delete("/{task_id}", summary="Delete a task")
async def delete_task(task_id: str, current_user: dict = Depends(get_current_user)) -> dict:
    await delete_task_for_user(task_id, current_user)
    return success("Task deleted")
