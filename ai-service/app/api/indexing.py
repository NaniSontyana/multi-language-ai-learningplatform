"""
Document Indexing API Endpoints
Handles syllabus document indexing into FAISS vector store
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import Optional
import os
import logging

from app.services.rag_service import index_document

logger = logging.getLogger(__name__)
router = APIRouter()


class IndexRequest(BaseModel):
    document_id: int
    file_path: str
    class_id: Optional[int] = 0
    subject_id: Optional[int] = 0


class IndexResponse(BaseModel):
    success: bool
    message: str
    document_id: int


@router.post("/index-document", response_model=IndexResponse)
async def index_document_endpoint(request: IndexRequest):
    """
    Index a syllabus document into the FAISS vector store.
    Called by Spring Boot backend after admin uploads a document.
    """
    if not os.path.exists(request.file_path):
        raise HTTPException(status_code=404, detail=f"File not found: {request.file_path}")

    source_name = os.path.basename(request.file_path)
    logger.info(f"Indexing document: {source_name}")

    success = index_document(
        request.file_path,
        source_name,
        request.class_id,
        request.subject_id
    )

    if success:
        return IndexResponse(
            success=True,
            message=f"Document '{source_name}' indexed successfully",
            document_id=request.document_id
        )
    else:
        return IndexResponse(
            success=False,
            message=f"Failed to index document '{source_name}'",
            document_id=request.document_id
        )
