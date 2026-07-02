import os
from motor.motor_asyncio import AsyncIOMotorClient
from functools import lru_cache

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/labeler_db")

_client = None

async def get_db():
    global _client
    if _client is None:
        _client = AsyncIOMotorClient(MONGO_URI)
    dbname = MONGO_URI.rsplit("/", 1)[-1]
    return _client[dbname]

async def init_indexes(db):
    await db.records.create_index([("date", 1), ("project", 1), ("labeler_id", 1)])
    await db.records.create_index([("labeler_id", 1)])
    await db.records.create_index([("project", 1)])
