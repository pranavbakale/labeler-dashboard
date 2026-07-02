from datetime import datetime, timedelta, date
import os
from functools import wraps
from typing import Optional, Tuple
from fastapi import Request

# Simple in-process cache keyed by path+query for a short TTL.
CACHE_TTL = int(os.getenv("CACHE_TTL_SECONDS", "30"))
_cache_store = {}

def _now_ts():
    return datetime.utcnow().timestamp()

def cacheable():
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Key off function name + sorted kwargs (rough but effective for demo)
            key = (func.__name__, tuple(sorted(kwargs.items())))
            if key in _cache_store:
                v, ts = _cache_store[key]
                if _now_ts() - ts < CACHE_TTL:
                    return v
            v = await func(*args, **kwargs)
            _cache_store[key] = (v, _now_ts())
            return v
        return wrapper
    return decorator

def parse_date_range(start: Optional[date], end: Optional[date]) -> Tuple[datetime, datetime]:
    if start is None and end is None:
        # default to last 30 days
        end_dt = datetime.utcnow().replace(hour=23, minute=59, second=59, microsecond=0)
        start_dt = end_dt - timedelta(days=29)
    else:
        if start is None:
            start = end
        if end is None:
            end = start
        start_dt = datetime(start.year, start.month, start.day, 0, 0, 0)
        end_dt = datetime(end.year, end.month, end.day, 23, 59, 59)
    return start_dt, end_dt
