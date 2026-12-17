from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq
from app.tools.date_time import get_date_time
from app.tools.weather import get_weather
from app.tools.calculator import calculator
from app.tools.currency import convert_currency
from app.tools.wikipedia import search_wikipedia
from app.core.config import settings

llm = ChatGroq(
    model=settings.LLM_MODEL,
    api_key=settings.GROQ_API_KEY,
    temperature=0
)

tools = [calculator, get_date_time, get_weather, convert_currency, search_wikipedia]

tools_by_name = {tool.name: tool for tool in tools}

llm_with_tools = llm.bind_tools(tools)

def generate_response(query: str):
    response = llm.invoke(query)

    return response.content
def generate_tool_response(query: str):

    messages = [
        SystemMessage(content=(
            "You are a tool-based AI assistant. "
            "You must use the calculator tool for every arithmetic calculation, "
            "even if the calculation is very simple. "
            "You must use the get_date_time tool for current date or time queries. "
            "You must use the get_weather tool for current weather queries. "
            "You must use the convert_currency tool for all currency conversions and exchange rate queries. "
            "You must use the search_wikipedia tool for factual questions about people, places, history and general knowledge. "
            "Include the Wikipedia source URL in your final response when using this tool. "
            "If a query requires multiple tools, execute all relevant tools. "
            "Do not answer using your own knowledge when a relevant tool is available. "
            "Generate the final response using the tool results."
        )),
        HumanMessage(content=query)
    ]

    tools_used = []

    for _ in range(5):

        response = llm_with_tools.invoke(messages)

        messages.append(response)

        if not response.tool_calls:

            if not tools_used:
                return {
                    "query": query,
                    "response": "Available tools: Calculator, Date & Time.",
                    "toolsUsed": [],
                    "status": "unsupported"
                }

            return {
                "query": query,
                "response": response.content,
                "toolsUsed": tools_used,
                "status": "success"
            }

        for tool_call in response.tool_calls:

            tool_name = tool_call["name"]

            selected_tool = tools_by_name[tool_name]

            tool_result = selected_tool.invoke(tool_call)

            messages.append(tool_result)

            if tool_name not in tools_used:
                tools_used.append(tool_name)

    return {
        "query": query,
        "response": "Maximum tool execution rounds reached.",
        "toolsUsed": tools_used,
        "status": "error"
    }