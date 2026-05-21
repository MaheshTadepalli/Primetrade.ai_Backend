from datetime import datetime, timezone

from fastapi import HTTPException, status
from pymongo import ReturnDocument

from app.database import get_database
from app.schemas.task import TaskCreate, TaskUpdate
from app.utils.serializers import object_id, serialize_task


def task_access_query(task_id: str, current_user: dict) -> dict:
    query = {"_id": object_id(task_id)}
    if current_user["role"] != "admin":
        query["created_by"] = object_id(current_user["id"])
    return query


async def create_task_for_user(payload: TaskCreate, current_user: dict) -> dict:
    now = datetime.now(timezone.utc)
    task = {
        "title": payload.title,
        "description": payload.description,
        "completed": payload.completed,
        "created_by": object_id(current_user["id"]),
        "created_at": now,
        "updated_at": now,
    }
    result = await get_database().tasks.insert_one(task)
    task["_id"] = result.inserted_id
    return serialize_task(task)


async def list_tasks_for_user(page: int, limit: int, current_user: dict) -> dict:
    db = get_database()
    skip = (page - 1) * limit
    query = {} if current_user["role"] == "admin" else {"created_by": object_id(current_user["id"])}
    cursor = db.tasks.find(query).sort("created_at", -1).skip(skip).limit(limit)
    tasks = [serialize_task(task) async for task in cursor]
    total = await db.tasks.count_documents(query)
    return {
        "tasks": tasks,
        "pagination": {"page": page, "limit": limit, "total": total, "pages": (total + limit - 1) // limit},
    }


async def get_task_for_user(task_id: str, current_user: dict) -> dict:
    task = await get_database().tasks.find_one({"_id": object_id(task_id)})
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    if current_user["role"] != "admin" and str(task["created_by"]) != current_user["id"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You cannot access this task")
    return serialize_task(task)


async def update_task_for_user(task_id: str, payload: TaskUpdate, current_user: dict) -> dict:
    updated_task = await get_database().tasks.find_one_and_update(
        task_access_query(task_id, current_user),
        {"$set": {**payload.model_dump(), "updated_at": datetime.now(timezone.utc)}},
        return_document=ReturnDocument.AFTER,
    )
    if not updated_task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return serialize_task(updated_task)


async def delete_task_for_user(task_id: str, current_user: dict) -> None:
    result = await get_database().tasks.delete_one(task_access_query(task_id, current_user))
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
