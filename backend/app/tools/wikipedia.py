import requests
from langchain_core.tools import tool


@tool
def search_wikipedia(query: str) -> dict:
    """Search Wikipedia for factual information about a topic, person, place or concept."""

    response = requests.get(
        "https://en.wikipedia.org/w/api.php",
        params={
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrlimit": 1,
            "prop": "extracts|info",
            "exintro": 1,
            "explaintext": 1,
            "inprop": "url",
            "format": "json",
            "formatversion": 2
        },
        headers={
            "User-Agent": "MultiToolAIAssistant/1.0 (https://github.com/sarfrazrasheed00/multi-tool-ai-assistant)"
        },
        timeout=10
    )

    response.raise_for_status()
    data = response.json()

    pages = data.get("query", {}).get("pages", [])

    if not pages:
        raise ValueError("No Wikipedia article found.")

    page = pages[0]

    return {
        "title": page["title"],
        "summary": page.get("extract", ""),
        "source": page.get("fullurl", "")
    }