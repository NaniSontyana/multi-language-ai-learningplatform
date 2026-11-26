import pytest
from app.api.recommendations import _rule_based_recommendations, StudentPerformanceData

def test_rule_based_recommendation_remedial():
    data = StudentPerformanceData(
        student_id=1,
        topic_scores=[
            {"topic_id": 1, "topic_name": "Fractions", "avg_score": 35.0, "attempts": 2}
        ],
        completed_topics=[],
        language="ENGLISH"
    )
    recs = _rule_based_recommendations(data)
    assert len(recs) == 1
    assert recs[0]["recommendation_type"] == "REMEDIAL"
    assert recs[0]["priority_score"] == 95.0
    assert "Fractions" in recs[0]["reason"]

def test_rule_based_recommendation_revision():
    data = StudentPerformanceData(
        student_id=2,
        topic_scores=[
            {"topic_id": 2, "topic_name": "Linear Equations", "avg_score": 55.0, "attempts": 1}
        ],
        completed_topics=[],
        language="ENGLISH"
    )
    recs = _rule_based_recommendations(data)
    assert len(recs) == 1
    assert recs[0]["recommendation_type"] == "REVISION"
    assert recs[0]["priority_score"] == 80.0

def test_rule_based_recommendation_telugu():
    data = StudentPerformanceData(
        student_id=3,
        topic_scores=[
            {"topic_id": 3, "topic_name": "భిన్నాంకాలు", "avg_score": 30.0, "attempts": 1}
        ],
        completed_topics=[],
        language="TELUGU"
    )
    recs = _rule_based_recommendations(data)
    assert len(recs) == 1
    assert recs[0]["recommendation_type"] == "REMEDIAL"
    assert "మళ్ళీ చదవండి" in recs[0]["reason"]
