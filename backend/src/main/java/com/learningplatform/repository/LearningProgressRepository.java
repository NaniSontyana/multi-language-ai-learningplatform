package com.learningplatform.repository;

import com.learningplatform.entity.LearningProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LearningProgressRepository extends JpaRepository<LearningProgress, Long> {

    Optional<LearningProgress> findByStudentIdAndTopicIdAndLessonId(Long studentId, Long topicId, Long lessonId);
    List<LearningProgress> findByStudentIdOrderByLastAccessedAtDesc(Long studentId);
    List<LearningProgress> findByStudentIdAndStatus(Long studentId, LearningProgress.Status status);

    @Query("SELECT COUNT(lp) FROM LearningProgress lp WHERE lp.student.id = :studentId AND lp.lessonCompleted = true")
    long countCompletedLessonsByStudentId(@Param("studentId") Long studentId);

    @Query("SELECT lp FROM LearningProgress lp WHERE lp.student.id = :studentId AND lp.bestQuizScore < 60")
    List<LearningProgress> findWeakTopicsByStudentId(@Param("studentId") Long studentId);
}
