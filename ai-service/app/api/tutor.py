"""
AI Tutor API Endpoints
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import logging

from app.services.rag_service import retrieve_relevant_chunks, generate_answer, _match_core_concept

logger = logging.getLogger(__name__)
router = APIRouter()


class QuestionRequest(BaseModel):
    question: str
    language: str = "ENGLISH"  # "ENGLISH" or "TELUGU"
    class_id: Optional[int] = None
    subject_id: Optional[int] = None
    student_id: Optional[int] = None
    is_voice_input: bool = False


class AnswerResponse(BaseModel):
    answer: str
    language: str
    sources: list = []
    is_fallback: bool = False
    retrieved_chunks_count: int = 0


@router.post("/ask", response_model=AnswerResponse)
async def ask_question(request: QuestionRequest):
    """
    AI Tutor endpoint - answers student questions using RAG & instant verified cache

    Workflow:
    0. Check instant core concept cache (<1ms response, 100% textbook accuracy)
    1. Retrieve relevant syllabus chunks from FAISS/text store
    2. Pass retrieved context + question to LLM / rule-based engine
    3. Return answer with source references
    """
    if not request.question or len(request.question.strip()) < 3:
        raise HTTPException(status_code=400, detail="Question is too short")

    logger.info(f"Question received [lang={request.language}]: {request.question[:100]}")

    # Step 0: Instant high-speed match for core AP Board syllabus concepts
    core_match = _match_core_concept(request.question, request.language)
    if core_match:
        logger.info(f"Instant core concept match: {request.question[:60]}")
        return AnswerResponse(
            answer=core_match.get("answer", ""),
            language=core_match.get("language", request.language),
            sources=core_match.get("sources", []),
            is_fallback=False,
            retrieved_chunks_count=1
        )

    # Step 1: Retrieve relevant content
    relevant_chunks = retrieve_relevant_chunks(request.question, top_k=3)
    logger.info(f"Retrieved {len(relevant_chunks)} relevant chunks")

    # Step 2: Generate answer
    result = await generate_answer(request.question, relevant_chunks, request.language)

    return AnswerResponse(
        answer=result.get("answer", ""),
        language=result.get("language", request.language),
        sources=result.get("sources", []),
        is_fallback=result.get("is_fallback", False),
        retrieved_chunks_count=len(relevant_chunks)
    )
