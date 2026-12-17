import requests
from langchain_core.tools import tool
from app.core.config import settings


@tool
def search_web(query: str) -> list:
    """Search the internet for recent news, updates and current information."""

    response = requests.post(
        "https://api.tavily.com/search",
        headers={
            "Authorization": f"Bearer {settings.TAVILY_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "query": query,
            "search_depth": "basic",
            "max_results": 3
        },
        timeout=30
    )

    response.raise_for_status()
    data = response.json()

    results = []

    for result in data.get("results", []):
        results.append({
            "title": result["title"],
            "content": result["content"],
            "url": result["url"]
        })

    if not results:
        raise ValueError("No search results found.")

    return results