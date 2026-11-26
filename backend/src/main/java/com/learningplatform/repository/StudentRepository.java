package com.learningplatform.repository;

import com.learningplatform.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUserId(Long userId);
    List<Student> findBySchoolClassId(Long classId);

    @Query("SELECT s FROM Student s WHERE s.schoolClass.id = :classId AND s.user.isActive = true")
    List<Student> findActiveStudentsByClassId(@Param("classId") Long classId);

    @Query("SELECT COUNT(s) FROM Student s WHERE s.schoolClass.id = :classId")
    long countByClassId(@Param("classId") Long classId);

    @Query("""
        SELECT DISTINCT s FROM Student s
        WHERE s.schoolClass.id IN (
            SELECT ta.schoolClass.id FROM TeacherAssignment ta WHERE ta.teacher.id = :teacherId
        )
    """)
    List<Student> findStudentsByTeacherId(@Param("teacherId") Long teacherId);
}
