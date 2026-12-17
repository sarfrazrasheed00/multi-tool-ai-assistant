from langchain_core.messages import HumanMessage
from langchain_groq import ChatGroq
from app.core.config import settings
from app.tools.calculator import calculator

llm = ChatGroq(
    model=settings.LLM_MODEL,
    api_key=settings.GROQ_API_KEY,
    temperature=0
)

llm_with_tools = llm.bind_tools([calculator])


def generate_response(query: str):
    response = llm.invoke(query)

    return response.content

def generate_tool_response(query: str):

    messages = [HumanMessage(content=query)]

    response = llm_with_tools.invoke(messages)

    if not response.tool_calls:
        return {
            "response": "Please ask a question related to the Calculator tool.",
            "toolsUsed": [],
            "status": "unsupported"
        }

    messages.append(response)

    tools_used = []

    for tool_call in response.tool_calls:

        if tool_call["name"] == "calculator":

            tool_result = calculator.invoke(tool_call)

            messages.append(tool_result)

            tools_used.append(tool_call["name"])

    final_response = llm.invoke(messages)

    return {
        "query": query,
        "response": final_response.content,
        "toolsUsed": tools_used,
        "status": "success"
    }