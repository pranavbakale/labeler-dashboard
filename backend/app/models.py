from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class LabelerOut(BaseModel):
    labeler_id: str
    labeler_name: str

class TimePoint(BaseModel):
    date: str
    accuracy: float
    tasks: int

class MetricOut(BaseModel):
    filters: Dict[str, Any]
    totals: Dict[str, Any]
    timeseries: List[TimePoint]

class BottleneckOut(BaseModel):
    labeler_id: str
    labeler_name: str
    avg_accuracy: float
    avg_tasks: float
    rework_rate: float
