import sqlite3
from contextlib import contextmanager

from .qrp_config import qrp_settings

def qrp_init_db() -> None:
    with sqlite3.connect(qrp_settings.QRP_DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS qrp_products (
              id TEXT PRIMARY KEY,
              name TEXT NOT NULL,
              price TEXT,
              sku TEXT,
              note TEXT,
              image_url TEXT,
              created_at TEXT NOT NULL
            );
            """
        )
        conn.commit()

@contextmanager
def qrp_conn():
    conn = sqlite3.connect(qrp_settings.QRP_DB_PATH)
    try:
        yield conn
    finally:
        conn.close()
