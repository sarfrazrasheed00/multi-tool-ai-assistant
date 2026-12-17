import requests
from langchain_core.tools import tool


@tool
def convert_currency(
    amount: float,
    from_currency: str,
    to_currency: str
) -> dict:
    """Convert an amount between currencies using ISO currency codes such as USD, PKR, EUR and GBP."""

    from_currency = from_currency.upper()
    to_currency = to_currency.upper()

    response = requests.get(
        f"https://open.er-api.com/v6/latest/{from_currency}",
        timeout=10
    )

    response.raise_for_status()
    data = response.json()

    if data.get("result") != "success":
        return {"error": "Unable to fetch exchange rates."}

    rate = data["rates"].get(to_currency)

    if rate is None:
        return {"error": "Unsupported currency."}

    converted_amount = amount * rate

    return {
        "amount": amount,
        "from_currency": from_currency,
        "to_currency": to_currency,
        "exchange_rate": rate,
        "converted_amount": round(converted_amount, 2),
        "last_updated": data["time_last_update_utc"]
    }