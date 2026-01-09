import os
from dataclasses import dataclass

@dataclass(frozen=True)
class QRPSettings:
    QRP_DB_PATH: str = os.getenv("QRP_DB_PATH", "./qrp_data.sqlite")
    QRP_ALLOWED_ORIGINS_RAW: str = os.getenv("QRP_ALLOWED_ORIGINS", "http://localhost:3012")

    @property
    def QRP_ALLOWED_ORIGINS(self) -> list[str]:
        return [x.strip() for x in self.QRP_ALLOWED_ORIGINS_RAW.split(",") if x.strip()]

qrp_settings = QRPSettings()
