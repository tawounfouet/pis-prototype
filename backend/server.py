import asyncio
from contextlib import suppress
import json
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
from pymongo.errors import DuplicateKeyError
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone

try:  # launched as `backend.server` (the default)
    from backend.clerk_auth import clerk_router, require_user
except ModuleNotFoundError:  # launched from inside backend/ as `server`
    from clerk_auth import clerk_router, require_user


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# One entry per collection: every field a route filters, sorts or dedupes on. Add the index in the same edit as the query.
INDEXES: dict[str, list[IndexModel]] = {
    "status_checks": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("timestamp", DESCENDING)], name="timestamp_desc"),
    ],
    "user_data": [
        IndexModel([("user_id", ASCENDING)], name="user_id", unique=True),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:  # one at a time so a bad spec skips only itself
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:  # never block boot on an index; the log line names what to fix
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks(limit: int = Query(20, ge=1, le=100)):
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).sort("timestamp", -1).limit(limit).to_list(limit)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

MAX_STATE_BYTES = 1_500_000
Records = Field(default_factory=list, max_length=5000)


class UserState(BaseModel):
    model_config = ConfigDict(extra="forbid")

    profile: dict
    context: str = Field(max_length=80)
    refs: dict
    timeline: List[dict] = Records
    events: List[dict] = Records
    goals: List[dict] = Records
    health: List[dict] = Records
    documents: List[dict] = Records
    finances: List[dict] = Records
    life: List[dict] = Records
    career: List[dict] = Records
    relations: List[dict] = Records
    education: List[dict] = Records
    activities: List[dict] = Records


class SaveUserState(BaseModel):
    data: UserState
    base_version: int = Field(ge=0)


@api_router.get("/me/data")
async def get_my_data(user: dict = Depends(require_user)):
    doc = await db.user_data.find_one({"user_id": user["user_id"]}, {"_id": 0, "data_json": 1, "version": 1})
    if not doc:
        return {"data": None, "version": 0}
    return {"data": json.loads(doc["data_json"]), "version": doc["version"]}


@api_router.put("/me/data")
async def save_my_data(body: SaveUserState, user: dict = Depends(require_user)):
    data_json = json.dumps(body.data.model_dump(), ensure_ascii=False)
    if len(data_json.encode()) > MAX_STATE_BYTES:
        raise HTTPException(status_code=413, detail="Data too large")
    now = datetime.now(timezone.utc).isoformat()
    conflict = HTTPException(status_code=409, detail="Data changed elsewhere")
    if body.base_version == 0:
        try:
            await db.user_data.insert_one({"user_id": user["user_id"], "data_json": data_json, "version": 1, "updated_at": now})
        except DuplicateKeyError:
            raise conflict
        return {"version": 1}
    result = await db.user_data.update_one(
        {"user_id": user["user_id"], "version": body.base_version},
        {"$set": {"data_json": data_json, "updated_at": now}, "$inc": {"version": 1}},
    )
    if not result.matched_count:
        raise conflict
    return {"version": body.base_version + 1}


# Include the router in the main app
app.include_router(api_router)
app.include_router(clerk_router)  # /api/clerk/config and /api/__clerk/*

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())  # background: a big index build must not block boot

@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()  # stop a build still running before its client closes
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()