# Generates sample data: 50+ labelers, Jan–Mar 2025, 10k+ records
import os
import random
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/labeler_db")

LABELERS = [
    {"labeler_id": f"lb{str(i).zfill(3)}", "labeler_name": f"Labeler {i:03d}"}
    for i in range(1, 61)  # 60 labelers
]
PROJECTS = ["Vision QA", "OCR Fixes", "Chat Moderation", "Audio Tagging"]

def daterange(start_date, end_date):
    current = start_date
    while current <= end_date:
        yield current
        current += timedelta(days=1)

async def main():
    client = AsyncIOMotorClient(MONGO_URI)
    dbname = MONGO_URI.rsplit("/", 1)[-1]
    db = client[dbname]

    await db.records.delete_many({})

    start = datetime(2025, 1, 1)
    end = datetime(2025, 3, 31)

    batch = []
    for d in daterange(start, end):
        # Each day: 60 labelers * ~2 project assignments (randomized presence)
        for lb in LABELERS:
            for proj in random.sample(PROJECTS, k=random.randint(1, 2)):
                tasks = random.randint(20, 120)
                accuracy = max(0.85, min(0.995, random.gauss(0.96, 0.02)))
                rework = 1 if random.random() < (1 - accuracy) * 3 else 0
                batch.append({
                    "labeler_id": lb["labeler_id"],
                    "labeler_name": lb["labeler_name"],
                    "project": proj,
                    "date": d,
                    "tasks_completed": tasks,
                    "accuracy": float(accuracy),
                    "rework_count": rework,
                })
        # Insert in chunks for memory
        if len(batch) >= 5000:
            await db.records.insert_many(batch)
            batch = []

    if batch:
        await db.records.insert_many(batch)

    # Helpful indexes
    await db.records.create_index([("date", 1), ("project", 1), ("labeler_id", 1)])
    await db.records.create_index([("labeler_id", 1)])

    total = await db.records.count_documents({})
    print(f"Seed complete. Inserted {total} documents.")

if __name__ == "__main__":
    asyncio.run(main())
