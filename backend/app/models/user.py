from typing import Literal, TypedDict

from bson import ObjectId


class UserModel(TypedDict):
    _id: ObjectId
    name: str
    email: str
    password: str
    role: Literal["user", "admin"]
