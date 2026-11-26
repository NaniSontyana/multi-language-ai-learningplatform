package com.learningplatform.repository;

import com.learningplatform.entity.SyllabusDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SyllabusDocumentRepository extends JpaRepository<SyllabusDocument, Long> {
}
