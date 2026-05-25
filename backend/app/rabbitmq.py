import json
import logging

import aio_pika

from app.config import settings

logger = logging.getLogger(__name__)


async def publish_browse_task(url: str) -> None:
    connection = await aio_pika.connect_robust(settings.rabbitmq_url)
    async with connection:
        channel = await connection.channel()
        await channel.declare_queue(settings.browse_queue, durable=True)
        message = aio_pika.Message(
            body=json.dumps({"url": url}).encode("utf-8"),
            delivery_mode=aio_pika.DeliveryMode.PERSISTENT,
            content_type="application/json",
        )
        await channel.default_exchange.publish(
            message,
            routing_key=settings.browse_queue,
        )
        logger.info("Enqueued browse task for url=%s", url)
