import requests
from langchain_core.tools import tool


@tool
def get_weather(city: str) -> dict:
    """Get current temperature, humidity and wind speed for a city."""

    geo_response = requests.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        params={"name": city, "count": 1},
        timeout=10
    )

    geo_response.raise_for_status()
    geo_data = geo_response.json()

    if not geo_data.get("results"):
        return {"error": "City not found."}

    location = geo_data["results"][0]

    weather_response = requests.get(
        "https://api.open-meteo.com/v1/forecast",
        params={
            "latitude": location["latitude"],
            "longitude": location["longitude"],
            "current": "temperature_2m,relative_humidity_2m,wind_speed_10m"
        },
        timeout=10
    )

    weather_response.raise_for_status()
    weather_data = weather_response.json()

    return {
        "city": location["name"],
        "country": location.get("country"),
        "temperature": weather_data["current"]["temperature_2m"],
        "humidity": weather_data["current"]["relative_humidity_2m"],
        "wind_speed": weather_data["current"]["wind_speed_10m"],
        "source": "https://open-meteo.com/"
    }