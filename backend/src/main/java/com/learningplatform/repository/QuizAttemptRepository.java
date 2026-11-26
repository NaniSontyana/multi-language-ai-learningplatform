package com.learningplatform.repository;

import com.learningplatform.entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt> findByStudentIdOrderByStartedAtDesc(Long studentId);
    List<QuizAttempt> findByStudentIdAndQuizId(Long studentId, Long quizId);
    List<QuizAttempt> findByStudentIdAndTopicId(Long studentId, Long topicId);

    @Query("SELECT AVG(qa.scorePercentage) FROM QuizAttempt qa WHERE qa.student.id = :studentId")
    Optional<Double> findAverageScoreByStudentId(@Param("studentId") Long studentId);

    @Query("SELECT AVG(qa.scorePercentage) FROM QuizAttempt qa WHERE qa.student.id = :studentId AND qa.topic.id = :topicId")
    Optional<Double> findAverageScoreByStudentAndTopic(@Param("studentId") Long studentId, @Param("topicId") Long topicId);

    @Query("SELECT AVG(qa.scorePercentage) FROM QuizAttempt qa WHERE qa.quiz.subject.id = :subjectId")
    Optional<Double> findAverageScoreBySubjectId(@Param("subjectId") Long subjectId);

    @Query("""
        SELECT qa.topic.id, qa.topic.topicName, AVG(qa.scorePercentage) as avg
        FROM QuizAttempt qa WHERE qa.student.id = :studentId
        GROUP BY qa.topic.id, qa.topic.topicName
        ORDER BY avg ASC
    """)
    List<Object[]> findTopicWiseScoreByStudentId(@Param("studentId") Long studentId);

    @Query("""
        SELECT qa.student.id, AVG(qa.scorePercentage) as avg
        FROM QuizAttempt qa
        WHERE qa.quiz.subject.id = :subjectId
        GROUP BY qa.student.id
        ORDER BY avg ASC
    """)
    List<Object[]> findStudentScoresBySubjectId(@Param("subjectId") Long subjectId);
}
