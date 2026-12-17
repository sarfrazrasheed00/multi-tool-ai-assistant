from app.services.llm_service import generate_response

from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def health_check():
    return {"status": "success"}

@router.get("/test-llm")
def test_llm():
    response = generate_response("Explain Python in one sentence.")

    return {"response": response}