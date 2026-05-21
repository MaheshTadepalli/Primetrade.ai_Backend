from datetime import datetime
from typing import TypedDict

from bson import ObjectId


class TaskModel(TypedDict):
    _id: ObjectId
    title: str
    description: str
    completed: bool
    created_by: ObjectId
    created_at: datetime
    updated_at: datetime
