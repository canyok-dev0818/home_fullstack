import json
import logging
import os
import time

import pika
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("browse-consumer")

RABBITMQ_URL = os.getenv("RABBITMQ_URL", "amqp://guest:guest@rabbitmq:5672/")
BROWSE_QUEUE = os.getenv("BROWSE_QUEUE", "browse.tasks")
SELENIUM_HUB_URL = os.getenv("SELENIUM_HUB_URL", "http://selenium-hub:4444/wd/hub")
PAGE_LOAD_TIMEOUT = int(os.getenv("PAGE_LOAD_TIMEOUT", "30"))


def wait_for_rabbitmq(max_attempts: int = 30, delay: float = 2.0) -> pika.BlockingConnection:
    last_error: Exception | None = None
    for attempt in range(1, max_attempts + 1):
        try:
            params = pika.URLParameters(RABBITMQ_URL)
            connection = pika.BlockingConnection(params)
            logger.info("Connected to RabbitMQ")
            return connection
        except Exception as exc:
            last_error = exc
            logger.warning("RabbitMQ not ready (%s/%s): %s", attempt, max_attempts, exc)
            time.sleep(delay)
    raise RuntimeError("RabbitMQ is unavailable") from last_error


def create_driver() -> webdriver.Remote:
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-gpu")
    options.add_argument("--window-size=1920,1080")
    options.add_argument(
        "user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    )
    driver = webdriver.Remote(command_executor=SELENIUM_HUB_URL, options=options)
    driver.set_page_load_timeout(PAGE_LOAD_TIMEOUT)
    return driver


def browse_url(url: str) -> str:
    driver = create_driver()
    try:
        logger.info("Opening url=%s", url)
        driver.get(url)
        WebDriverWait(driver, PAGE_LOAD_TIMEOUT).until(
            EC.presence_of_element_located((By.TAG_NAME, "body"))
        )
        html = driver.page_source
        logger.info("PAGE HTML (%s chars):\n%s", len(html), html)
        return html
    finally:
        driver.quit()


def on_message(channel, method, _properties, body: bytes) -> None:
    try:
        payload = json.loads(body.decode("utf-8"))
        url = payload["url"]
    except (json.JSONDecodeError, KeyError) as exc:
        logger.error("Invalid message: %s", body)
        channel.basic_ack(delivery_tag=method.delivery_tag)
        return

    try:
        browse_url(url)
        channel.basic_ack(delivery_tag=method.delivery_tag)
    except Exception:
        logger.exception("Failed to process url=%s", url)
        channel.basic_nack(delivery_tag=method.delivery_tag, requeue=False)


def main() -> None:
    connection = wait_for_rabbitmq()
    channel = connection.channel()
    channel.queue_declare(queue=BROWSE_QUEUE, durable=True)
    channel.basic_qos(prefetch_count=1)
    channel.basic_consume(queue=BROWSE_QUEUE, on_message_callback=on_message)

    logger.info("Consumer started, queue=%s, hub=%s", BROWSE_QUEUE, SELENIUM_HUB_URL)
    channel.start_consuming()


if __name__ == "__main__":
    main()
