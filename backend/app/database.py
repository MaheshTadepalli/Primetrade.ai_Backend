from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.config import settings

client: AsyncIOMotorClient | None = None
database: AsyncIOMotorDatabase | None = None


async def connect_to_mongo() -> None:
    global client, database
    client = AsyncIOMotorClient(settings.mongo_uri)
    database = client.get_default_database()
    await database.users.create_index("email", unique=True)
    await database.tasks.create_index("created_by")
    await database.tasks.create_index("created_at")
    print("MongoDB connected")


async def close_mongo_connection() -> None:
    if client is not None:
        client.close()


def get_database() -> AsyncIOMotorDatabase:
    if database is None:
        raise RuntimeError("Database has not been initialized")
    return database
