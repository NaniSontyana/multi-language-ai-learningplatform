package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.entity.Lesson;
import com.learningplatform.entity.LearningProgress;
import com.learningplatform.entity.Student;
import com.learningplatform.repository.LearningProgressRepository;
import com.learningplatform.repository.LessonRepository;
import com.learningplatform.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonRepository lessonRepository;
    private final LearningProgressRepository progressRepository;
    private final StudentRepository studentRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Lesson>>> getLessons(
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) String search) {

        List<Lesson> lessons;

        if (topicId != null) {
            lessons = lessonRepository.findByTopicIdAndIsActiveTrue(topicId);
        } else if (classId != null && subjectId != null) {
            lessons = lessonRepository.findBySchoolClassIdAndSubjectIdAndIsActiveTrue(classId, subjectId);
        } else if (classId != null) {
            lessons = lessonRepository.findBySchoolClassIdAndIsActiveTrue(classId);
        } else if (subjectId != null) {
            lessons = lessonRepository.findBySubjectIdAndIsActiveTrue(subjectId);
        } else if (search != null && !search.isEmpty()) {
            lessons = lessonRepository.searchLessons(search);
        } else {
            lessons = lessonRepository.findAll();
        }

        return ResponseEntity.ok(ApiResponse.success(lessons));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Lesson>> getLesson(@PathVariable Long id) {
        Lesson lesson = lessonRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Lesson not found"));
        return ResponseEntity.ok(ApiResponse.success(lesson));
    }

    @PostMapping("/{lessonId}/complete")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
    public ResponseEntity<ApiResponse<String>> markLessonComplete(
            @PathVariable Long lessonId,
            @RequestParam Long studentId) {

        Lesson lesson = lessonRepository.findById(lessonId)
            .orElseThrow(() -> new RuntimeException("Lesson not found"));
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));

        Optional<LearningProgress> existingProgress =
            progressRepository.findByStudentIdAndTopicIdAndLessonId(
                studentId, lesson.getTopic().getId(), lessonId);

        LearningProgress progress = existingProgress.orElse(
            LearningProgress.builder()
                .student(student)
                .topic(lesson.getTopic())
                .lesson(lesson)
                .build());

        progress.setLessonCompleted(true);
        progress.setLessonCompletedAt(LocalDateTime.now());
        progress.setLastAccessedAt(LocalDateTime.now());
        if (progress.getStatus() == LearningProgress.Status.NOT_STARTED) {
            progress.setStatus(LearningProgress.Status.IN_PROGRESS);
        }
        progressRepository.save(progress);

        return ResponseEntity.ok(ApiResponse.success("Lesson marked as completed", null));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Lesson>> createLesson(@RequestBody Lesson lesson) {
        lesson.setActive(true);
        return ResponseEntity.ok(ApiResponse.success("Lesson created", lessonRepository.save(lesson)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
    public ResponseEntity<ApiResponse<Lesson>> updateLesson(@PathVariable Long id, @RequestBody Lesson updated) {
        Lesson lesson = lessonRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Lesson not found"));
        lesson.setLessonTitle(updated.getLessonTitle());
        lesson.setLessonContent(updated.getLessonContent());
        lesson.setLessonContentTelugu(updated.getLessonContentTelugu());
        lesson.setDifficultyLevel(updated.getDifficultyLevel());
        return ResponseEntity.ok(ApiResponse.success("Lesson updated", lessonRepository.save(lesson)));
    }
}
