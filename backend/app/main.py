# from fastapi import FastAPI, Depends, Query
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from typing import Optional, List
# from datetime import datetime, date
# from .db import get_db, init_indexes
# from .models import MetricOut, LabelerOut, BottleneckOut
# from .utils import parse_date_range, cacheable
# from .queries import aggregate_metrics, list_labelers, find_bottlenecks

# app = FastAPI(title="Labeler Performance API", version="1.0.0")

# # CORS for local dev
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.on_event("startup")
# async def on_startup():
#     db = await get_db()
#     await init_indexes(db)

# @app.get("/health")
# async def health():
#     return {"status": "ok"}

# @app.get("/labelers", response_model=List[LabelerOut])
# @cacheable()
# async def labelers(project: Optional[str] = None):
#     db = await get_db()
#     return await list_labelers(db, project)

# @app.get("/metrics", response_model=MetricOut)
# @cacheable()
# async def metrics(
#     start: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
#     end: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
#     project: Optional[str] = None,
#     labeler_id: Optional[str] = None,
#     min_accuracy: Optional[float] = Query(None, ge=0, le=1),
# ):
#     db = await get_db()
#     start_dt, end_dt = parse_date_range(start, end)
#     return await aggregate_metrics(db, start_dt, end_dt, project, labeler_id, min_accuracy)

# @app.get("/bottlenecks", response_model=List[BottleneckOut])
# @cacheable()
# async def bottlenecks(
#     start: Optional[date] = None,
#     end: Optional[date] = None,
#     top: int = Query(5, ge=1, le=50),
# ):
#     db = await get_db()
#     start_dt, end_dt = parse_date_range(start, end)
#     return await find_bottlenecks(db, start_dt, end_dt, top)










# from fastapi import FastAPI, Depends, Query
# from fastapi.responses import RedirectResponse, JSONResponse
# from pydantic import BaseModel
# from typing import Optional, List
# from datetime import datetime, date
# from .db import get_db, init_indexes
# from .models import MetricOut, LabelerOut, BottleneckOut
# from .utils import parse_date_range, cacheable
# from .queries import aggregate_metrics, list_labelers, find_bottlenecks

# app = FastAPI(title="Labeler Performance API", version="1.0.0")

# # CORS for local dev
# from fastapi.middleware.cors import CORSMiddleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.on_event("startup")
# async def on_startup():
#     db = await get_db()
#     await init_indexes(db)

# @app.get("/health")
# async def health():
#     return {"status": "ok"}

# @app.get("/")
# async def root():
#     # Redirect people hitting the API root to interactive docs
#     return RedirectResponse(url="/docs")

# @app.get("/info")
# async def info():
#     return JSONResponse({
#         "name": "Labeler Performance API",
#         "docs": "/docs",
#         "endpoints": ["/labelers", "/metrics", "/bottlenecks", "/health"]
#     })

# @app.get("/labelers", response_model=List[LabelerOut])
# @cacheable()
# async def labelers(project: Optional[str] = None):
#     db = await get_db()
#     return await list_labelers(db, project)

# @app.get("/metrics", response_model=MetricOut)
# @cacheable()
# async def metrics(
#     start: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
#     end: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
#     project: Optional[str] = None,
#     labeler_id: Optional[str] = None,
#     min_accuracy: Optional[float] = Query(None, ge=0, le=1),
# ):
#     db = await get_db()
#     start_dt, end_dt = parse_date_range(start, end)
#     return await aggregate_metrics(db, start_dt, end_dt, project, labeler_id, min_accuracy)

# @app.get("/bottlenecks", response_model=List[BottleneckOut])
# @cacheable()
# async def bottlenecks(
#     start: Optional[date] = None,
#     end: Optional[date] = None,
#     top: int = Query(5, ge=1, le=50),
# ):
#     db = await get_db()
#     start_dt, end_dt = parse_date_range(start, end)
#     return await find_bottlenecks(db, start_dt, end_dt, top)







from fastapi import FastAPI, Depends, Query
from fastapi.responses import RedirectResponse, JSONResponse
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, date
from .db import get_db, init_indexes
from .models import MetricOut, LabelerOut, BottleneckOut
from .utils import parse_date_range, cacheable
from .queries import aggregate_metrics, list_labelers, find_bottlenecks

app = FastAPI(title="Labeler Performance API", version="1.0.0")

# CORS for local dev
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def on_startup():
    db = await get_db()
    await init_indexes(db)

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/")
async def root():
    # Redirect people hitting the API root to interactive docs
    return RedirectResponse(url="/docs")

@app.get("/info")
async def info():
    return JSONResponse({
        "name": "Labeler Performance API",
        "docs": "/docs",
        "endpoints": ["/labelers", "/metrics", "/bottlenecks", "/health"]
    })

@app.get("/labelers", response_model=List[LabelerOut])
@cacheable()
async def labelers(project: Optional[str] = None):
    db = await get_db()
    return await list_labelers(db, project)

@app.get("/metrics", response_model=MetricOut)
@cacheable()
async def metrics(
    start: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
    end: Optional[date] = Query(None, description="inclusive, YYYY-MM-DD"),
    project: Optional[str] = None,
    labeler_id: Optional[str] = None,
    min_accuracy: Optional[float] = Query(None, ge=0, le=1),
):
    db = await get_db()
    start_dt, end_dt = parse_date_range(start, end)
    return await aggregate_metrics(db, start_dt, end_dt, project, labeler_id, min_accuracy)

@app.get("/bottlenecks", response_model=List[BottleneckOut])
@cacheable()
async def bottlenecks(
    start: Optional[date] = None,
    end: Optional[date] = None,
    top: int = Query(5, ge=1, le=50),
):
    db = await get_db()
    start_dt, end_dt = parse_date_range(start, end)
    return await find_bottlenecks(db, start_dt, end_dt, top)
