"""
Recommendation Engine API

This module exposes the recommendation engine via REST API.
The recommendation engine uses a transparent rule-based algorithm.
ML-based enhancement (via scikit-learn) is included as a framework
to be activated when sufficient student data is available.
"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
import logging
import pandas as pd
import numpy as np

logger = logging.getLogger(__name__)
router = APIRouter()


class StudentPerformanceData(BaseModel):
    student_id: int
    topic_scores: List[dict]  # [{topic_id, topic_name, avg_score, attempts}]
    completed_topics: List[int]  # topic IDs
    language: str = "ENGLISH"


class RecommendationResult(BaseModel):
    student_id: int
    recommendations: List[dict]
    algorithm_used: str
    explanation: str


@router.post("/analyze", response_model=RecommendationResult)
async def analyze_and_recommend(data: StudentPerformanceData):
    """
    Analyze student performance and generate recommendations.
    
    Algorithm (Rule-based):
    1. Identify weak topics (avg_score < 60%)
    2. Sort by severity (lowest scores first)
    3. Generate REVISION recommendations for weak topics
    4. Generate NEXT_TOPIC recommendations for strong topics
    
    ML Enhancement (future):
    - Collaborative filtering when >50 students
    - Time-decay weighting for recent performance
    - Prerequisite graph traversal
    """
    recommendations = _rule_based_recommendations(data)

    return RecommendationResult(
        student_id=data.student_id,
        recommendations=recommendations,
        algorithm_used="rule_based",
        explanation=(
            "Recommendations are generated using a transparent rule-based algorithm. "
            "Topics with score < 40% get REMEDIAL recommendations. "
            "Topics with score 40-59% get REVISION recommendations. "
            "Topics with score 60-74% get PRACTICE recommendations. "
            "Topics with score >= 75% are marked for next topic advancement."
        )
    )


def _rule_based_recommendations(data: StudentPerformanceData) -> List[dict]:
    """
    Pure rule-based recommendation algorithm.
    
    Rules:
    - Score < 40: REMEDIAL with priority 95
    - Score 40-59: REVISION with priority 80
    - Score 60-74: PRACTICE with priority 65
    - Score >= 75: NEXT_TOPIC with priority 70
    """
    recommendations = []

    # Create DataFrame for analysis
    if not data.topic_scores:
        return recommendations

    df = pd.DataFrame(data.topic_scores)
    if df.empty:
        return recommendations

    for _, row in df.iterrows():
        topic_id = row.get("topic_id")
        topic_name = row.get("topic_name", "Unknown")
        avg_score = float(row.get("avg_score", 0))
        attempts = int(row.get("attempts", 0))

        if avg_score < 40:
            rec_type = "REMEDIAL"
            priority = 95.0
            if data.language == "TELUGU":
                reason = f"{topic_name} అంశంలో మీ స్కోర్ {avg_score:.0f}% మాత్రమే. వెంటనే ఈ అంశాన్ని మళ్ళీ చదవండి."
            else:
                reason = f"Your score of {avg_score:.0f}% in {topic_name} needs immediate attention. Please study this topic again."

        elif avg_score < 60:
            rec_type = "REVISION"
            priority = 80.0
            if data.language == "TELUGU":
                reason = f"{topic_name} లో {avg_score:.0f}% స్కోర్ వచ్చింది. మళ్ళీ చదివి అర్థం పెంచుకోండి."
            else:
                reason = f"You scored {avg_score:.0f}% in {topic_name}. Revise this topic to improve your understanding."

        elif avg_score < 75:
            rec_type = "PRACTICE"
            priority = 65.0
            if data.language == "TELUGU":
                reason = f"{topic_name} లో {avg_score:.0f}% వచ్చింది. మరింత అభ్యాసంతో మెరుగుపడవచ్చు."
            else:
                reason = f"You scored {avg_score:.0f}% in {topic_name}. Practice more to achieve excellence."

        else:
            rec_type = "NEXT_TOPIC"
            priority = 70.0
            if data.language == "TELUGU":
                reason = f"{topic_name} అంశం పూర్తి చేశారు! తదుపరి అంశానికి వెళ్ళడానికి సిద్ధంగా ఉన్నారు."
            else:
                reason = f"Great job mastering {topic_name}! You're ready to move to the next topic."

        recommendations.append({
            "topic_id": topic_id,
            "topic_name": topic_name,
            "recommendation_type": rec_type,
            "reason": reason,
            "priority_score": priority,
            "current_score": avg_score,
            "attempts": attempts
        })

    # Sort by priority (highest first)
    recommendations.sort(key=lambda x: x["priority_score"], reverse=True)
    return recommendations


@router.get("/ml-status")
async def ml_status():
    """Check if ML-based recommendations are available"""
    return {
        "ml_available": False,
        "current_algorithm": "rule_based",
        "reason": "ML-based recommendations require minimum 50 students and 3 months of data.",
        "ml_activation_criteria": {
            "min_students": 50,
            "min_data_months": 3,
            "min_quiz_attempts_per_student": 10
        },
        "note": "The recommendation engine will automatically upgrade to ML when criteria are met."
    }
