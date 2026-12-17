from datetime import datetime
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from langchain_core.tools import tool


@tool
def get_date_time(timezone: str) -> str:
    """Get current date and time using an IANA timezone such as
    Asia/Karachi, Europe/London or America/New_York."""

    try:
        current_time = datetime.now(ZoneInfo(timezone))

        return current_time.strftime(
            "%A, %d %B %Y, %I:%M:%S %p %Z"
        )

    except ZoneInfoNotFoundError:
        raise ValueError("Invalid or unsupported timezone.")