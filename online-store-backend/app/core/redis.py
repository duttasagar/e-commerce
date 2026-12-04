
from redis.asyncio import Redis

from app.core.config import settings

redis_client = Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    decode_responses=True,
)

async def check_redis_connection():
    return await redis_client.ping()

async def close_redis_connection():
    await redis_client.aclose()