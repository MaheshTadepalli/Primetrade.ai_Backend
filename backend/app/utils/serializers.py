from bson import ObjectId


def object_id(value: str) -> ObjectId:
    if not ObjectId.is_valid(value):
        raise ValueError("Invalid resource id")
    return ObjectId(value)


def serialize_user(user: dict) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
    }


def serialize_task(task: dict) -> dict:
    return {
        "id": str(task["_id"]),
        "_id": str(task["_id"]),
        "title": task["title"],
        "description": task["description"],
        "completed": task["completed"],
        "created_by": str(task["created_by"]),
        "created_at": task["created_at"].isoformat(),
    }
