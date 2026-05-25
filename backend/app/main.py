import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, HttpUrl

from app.rabbitmq import publish_browse_task

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class BrowseRequest(BaseModel):
    url: HttpUrl


class BrowseResponse(BaseModel):
    status: str
    message: str
    url: str


@asynccontextmanager
async def lifespan(_app: FastAPI):
    logger.info("API service started")
    yield
    logger.info("API service stopped")


app = FastAPI(
    title="HomeOffer Browse API",
    description="Accepts Avito listing URLs and enqueues them for Selenium scraping.",
    version="1.0.0",
    lifespan=lifespan,
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/browse", response_model=BrowseResponse)
async def browse(body: BrowseRequest) -> BrowseResponse:
    url = str(body.url)
    if "avito.ru" not in url:
        raise HTTPException(status_code=400, detail="URL must point to avito.ru")

    try:
        await publish_browse_task(url)
    except Exception as exc:
        logger.exception("Failed to enqueue browse task")
        raise HTTPException(status_code=503, detail="Queue unavailable") from exc

    return BrowseResponse(
        status="queued",
        message="Задача поставлена в очередь на сканирование",
        url=url,
    )
