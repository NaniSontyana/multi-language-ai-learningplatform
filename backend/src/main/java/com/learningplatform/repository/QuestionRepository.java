package com.learningplatform.repository;

import com.learningplatform.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByQuizIdAndIsActiveTrueOrderBySequenceOrder(Long quizId);
    List<Question> findByTopicIdAndIsActiveTrue(Long topicId);
}
