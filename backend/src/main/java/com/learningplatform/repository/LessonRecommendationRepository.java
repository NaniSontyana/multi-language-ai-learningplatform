package com.learningplatform.repository;

import com.learningplatform.entity.LessonRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonRecommendationRepository extends JpaRepository<LessonRecommendation, Long> {

    List<LessonRecommendation> findByStudentIdAndIsCompletedFalseAndIsDismissedFalseOrderByPriorityScoreDesc(Long studentId);
    List<LessonRecommendation> findByStudentIdOrderByGeneratedAtDesc(Long studentId);
    boolean existsByStudentIdAndTopicIdAndRecommendationType(
        Long studentId, Long topicId, LessonRecommendation.RecommendationType type);
    void deleteByStudentIdAndTopicIdAndIsCompletedFalse(Long studentId, Long topicId);
}
