package com.learningplatform.repository;

import com.learningplatform.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findBySchoolClassIdAndIsActiveTrueOrderBySubjectName(Long classId);
    long countByIsActiveTrue();
}
