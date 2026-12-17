from app.services.llm_service import generate_response, generate_tool_response
from app.schemas.query import QueryRequest, QueryResponse

from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def health_check():
    return {"status": "success"}

@router.get("/test-llm")
def test_llm():
    response = generate_response("Explain Python in one sentence.")

    return {"response": response}

@router.get("/test-tool")
def test_tool(query: str):
    return generate_tool_response(query)

@router.post("/query", response_model=QueryResponse)
def process_query(request: QueryRequest):
    return generate_tool_response(request.query)