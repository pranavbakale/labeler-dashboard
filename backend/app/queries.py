from datetime import datetime
from typing import Optional, List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from .models import MetricOut, TimePoint, LabelerOut, BottleneckOut

async def list_labelers(db: AsyncIOMotorDatabase, project: Optional[str]) -> List[LabelerOut]:
    match = {"project": project} if project else {}
    cursor = db.records.aggregate([
        {"$match": match},
        {"$group": {"_id": {"labeler_id": "$labeler_id", "labeler_name": "$labeler_name"}}},
        {"$project": {"_id": 0, "labeler_id": "$_id.labeler_id", "labeler_name": "$_id.labeler_name"}},
        {"$sort": {"labeler_name": 1}}
    ])
    out = []
    async for doc in cursor:
        out.append(LabelerOut(**doc))
    return out

async def aggregate_metrics(
    db: AsyncIOMotorDatabase,
    start: datetime,
    end: datetime,
    project: Optional[str],
    labeler_id: Optional[str],
    min_accuracy: Optional[float],
) -> MetricOut:
    match: Dict[str, Any] = {"date": {"$gte": start, "$lte": end}}
    if project:
        match["project"] = project
    if labeler_id:
        match["labeler_id"] = labeler_id
    if min_accuracy is not None:
        match["accuracy"] = {"$gte": float(min_accuracy)}

    pipeline = [
        {"$match": match},
        {"$group": {
            "_id": {"date": {"$dateToString": {"format": "%Y-%m-%d", "date": "$date"}}},
            "tasks": {"$sum": "$tasks_completed"},
            "avg_acc": {"$avg": "$accuracy"}
        }},
        {"$sort": {"_id.date": 1}},
    ]

    # totals pipeline
    totals_pipeline = [
        {"$match": match},
        {"$group": {
            "_id": None,
            "tasks": {"$sum": "$tasks_completed"},
            "avg_acc": {"$avg": "$accuracy"},
            "labelers": {"$addToSet": "$labeler_id"}
        }},
        {"$project": {"_id": 0, "tasks": 1, "avg_acc": 1, "labeler_count": {"$size": "$labelers"}}}
    ]

    timeseries: List[TimePoint] = []
    async for doc in db.records.aggregate(pipeline):
        timeseries.append(TimePoint(date=doc["_id"]["date"], accuracy=round(doc["avg_acc"], 4), tasks=int(doc["tasks"])))

    totals_doc = await db.records.aggregate(totals_pipeline).to_list(length=1)
    totals = totals_doc[0] if totals_doc else {"tasks": 0, "avg_acc": 0, "labeler_count": 0}

    return MetricOut(
        filters={
            "project": project,
            "labeler_id": labeler_id,
            "min_accuracy": min_accuracy,
            "start": start.isoformat(),
            "end": end.isoformat(),
        },
        totals={"tasks": int(totals["tasks"]), "avg_accuracy": round(float(totals["avg_acc"] or 0), 4), "labeler_count": int(totals["labeler_count"])},
        timeseries=timeseries
    )

async def find_bottlenecks(db: AsyncIOMotorDatabase, start: datetime, end: datetime, top: int) -> List[BottleneckOut]:
    match = {"date": {"$gte": start, "$lte": end}}
    pipeline = [
        {"$match": match},
        {"$group": {
            "_id": {"labeler_id": "$labeler_id", "labeler_name": "$labeler_name"},
            "avg_accuracy": {"$avg": "$accuracy"},
            "avg_tasks": {"$avg": "$tasks_completed"},
            "rework_rate": {"$avg": {"$cond": [{"$gt": ["$rework_count", 0]}, 1, 0]}},
        }},
        {"$sort": {"avg_accuracy": 1, "avg_tasks": 1, "rework_rate": -1}},
        {"$limit": top},
        {"$project": {
            "_id": 0,
            "labeler_id": "$_id.labeler_id",
            "labeler_name": "$_id.labeler_name",
            "avg_accuracy": {"$round": ["$avg_accuracy", 4]},
            "avg_tasks": {"$round": ["$avg_tasks", 2]},
            "rework_rate": {"$round": ["$rework_rate", 4]},
        }}
    ]
    results: List[BottleneckOut] = []
    async for doc in db.records.aggregate(pipeline):
        results.append(BottleneckOut(**doc))
    return results
