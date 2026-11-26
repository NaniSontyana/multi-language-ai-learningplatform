package com.learningplatform.repository;

import com.learningplatform.entity.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByTopicIdAndIsActiveTrue(Long topicId);
    List<Quiz> findBySubjectIdAndIsActiveTrue(Long subjectId);
    List<Quiz> findBySchoolClassIdAndSubjectIdAndIsActiveTrue(Long classId, Long subjectId);
    List<Quiz> findBySchoolClassIdAndIsActiveTrue(Long classId);
    long countByIsActiveTrue();
}
