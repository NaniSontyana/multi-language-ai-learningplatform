package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.entity.SyllabusDocument;
import com.learningplatform.repository.SyllabusDocumentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin/syllabus")
@RequiredArgsConstructor
@Slf4j
public class SyllabusController {

    @Value("${app.syllabus.upload.dir}")
    private String uploadDir;

    @Value("${app.ai.service.url}")
    private String aiServiceUrl;

    private final SyllabusDocumentRepository syllabusDocumentRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    private static final List<String> ALLOWED_TYPES = Arrays.asList("application/pdf", "text/plain");
    private static final long MAX_SIZE = 50 * 1024 * 1024; // 50MB

    @PostMapping("/upload")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> uploadSyllabus(
            @RequestParam("file") MultipartFile file,
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long topicId) {

        // Validate file
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Please select a file to upload"));
        }

        String contentType = file.getContentType();
        if (!ALLOWED_TYPES.contains(contentType)) {
            return ResponseEntity.badRequest().body(
                ApiResponse.error("Only PDF and text files are allowed"));
        }

        if (file.getSize() > MAX_SIZE) {
            return ResponseEntity.badRequest().body(
                ApiResponse.error("File size must be less than 50MB"));
        }

        try {
            // Create upload directory
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath);

            // Save to DB
            SyllabusDocument doc = SyllabusDocument.builder()
                .documentName(file.getOriginalFilename())
                .fileName(fileName)
                .filePath(filePath.toString())
                .fileSize(file.getSize())
                .fileType(contentType)
                .isIndexed(false)
                .build();
            syllabusDocumentRepository.save(doc);

            // Trigger indexing in AI service (async)
            try {
                Map<String, Object> indexRequest = Map.of(
                    "document_id", doc.getId(),
                    "file_path", filePath.toString(),
                    "class_id", classId != null ? classId : 0,
                    "subject_id", subjectId != null ? subjectId : 0
                );
                restTemplate.postForObject(aiServiceUrl + "/index-document", indexRequest, Map.class);
            } catch (Exception e) {
                log.warn("Could not trigger AI indexing: {}", e.getMessage());
            }

            return ResponseEntity.ok(ApiResponse.success(
                "Syllabus document uploaded successfully: " + fileName, null));

        } catch (IOException e) {
            log.error("Failed to upload file: {}", e.getMessage());
            return ResponseEntity.internalServerError().body(
                ApiResponse.error("Failed to upload file: " + e.getMessage()));
        }
    }

    @GetMapping("/documents")
    public ResponseEntity<ApiResponse<List<SyllabusDocument>>> getDocuments() {
        return ResponseEntity.ok(ApiResponse.success(syllabusDocumentRepository.findAll()));
    }
}
