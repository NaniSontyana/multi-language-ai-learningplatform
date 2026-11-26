package com.learningplatform.repository;

import com.learningplatform.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {

    List<Lesson> findBySchoolClassIdAndIsActiveTrue(Long classId);
    List<Lesson> findBySubjectIdAndIsActiveTrue(Long subjectId);
    List<Lesson> findByTopicIdAndIsActiveTrue(Long topicId);
    List<Lesson> findBySchoolClassIdAndSubjectIdAndIsActiveTrue(Long classId, Long subjectId);

    @Query("SELECT l FROM Lesson l WHERE l.isActive = true AND " +
           "(LOWER(l.lessonTitle) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(l.lessonDescription) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Lesson> searchLessons(@Param("keyword") String keyword);

    long countByIsActiveTrue();
}
