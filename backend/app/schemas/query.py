from typing import Literal
from pydantic import BaseModel, Field


class QueryRequest(BaseModel):
    query: str = Field(min_length=1, max_length=2000)


class QueryResponse(BaseModel):
    query: str
    response: str
    toolsUsed: list[str]
    status: Literal["success", "error", "unsupported"]