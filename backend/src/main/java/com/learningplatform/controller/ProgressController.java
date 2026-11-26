package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.entity.LearningProgress;
import com.learningplatform.repository.LearningProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final LearningProgressRepository progressRepository;

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<List<LearningProgress>>> getStudentProgress(
            @PathVariable Long studentId) {
        List<LearningProgress> progress = progressRepository.findByStudentIdOrderByLastAccessedAtDesc(studentId);
        return ResponseEntity.ok(ApiResponse.success(progress));
    }

    @GetMapping("/student/{studentId}/completed")
    public ResponseEntity<ApiResponse<List<LearningProgress>>> getCompletedTopics(
            @PathVariable Long studentId) {
        List<LearningProgress> progress = progressRepository.findByStudentIdAndStatus(
            studentId, LearningProgress.Status.COMPLETED);
        return ResponseEntity.ok(ApiResponse.success(progress));
    }

    @GetMapping("/student/{studentId}/stats")
    public ResponseEntity<ApiResponse<?>> getProgressStats(@PathVariable Long studentId) {
        long completed = progressRepository.countCompletedLessonsByStudentId(studentId);
        List<LearningProgress> allProgress = progressRepository.findByStudentIdOrderByLastAccessedAtDesc(studentId);
        List<LearningProgress> weakTopics = progressRepository.findWeakTopicsByStudentId(studentId);

        return ResponseEntity.ok(ApiResponse.success(java.util.Map.of(
            "completedLessons", completed,
            "totalTopicsStudied", allProgress.size(),
            "weakTopicsCount", weakTopics.size(),
            "inProgressTopics", allProgress.stream()
                .filter(p -> p.getStatus() == LearningProgress.Status.IN_PROGRESS)
                .count()
        )));
    }
}
