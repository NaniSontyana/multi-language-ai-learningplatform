package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.entity.LessonRecommendation;
import com.learningplatform.entity.LearningProgress;
import com.learningplatform.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<List<LessonRecommendation>>> getActiveRecommendations(
            @PathVariable Long studentId) {
        List<LessonRecommendation> recs = recommendationService.getActiveRecommendations(studentId);
        return ResponseEntity.ok(ApiResponse.success(recs));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<ApiResponse<String>> markCompleted(@PathVariable Long id) {
        recommendationService.markRecommendationCompleted(id);
        return ResponseEntity.ok(ApiResponse.success("Recommendation marked as completed", null));
    }

    @PatchMapping("/{id}/dismiss")
    public ResponseEntity<ApiResponse<String>> dismiss(@PathVariable Long id) {
        recommendationService.dismissRecommendation(id);
        return ResponseEntity.ok(ApiResponse.success("Recommendation dismissed", null));
    }

    @GetMapping("/student/{studentId}/weak-topics")
    public ResponseEntity<ApiResponse<List<LearningProgress>>> getWeakTopics(
            @PathVariable Long studentId) {
        List<LearningProgress> weakTopics = recommendationService.getWeakTopics(studentId);
        return ResponseEntity.ok(ApiResponse.success(weakTopics));
    }

    @PostMapping("/generate")
    public ResponseEntity<ApiResponse<String>> generateRecommendations(
            @RequestParam Long studentId,
            @RequestParam Long topicId,
            @RequestParam double score) {
        recommendationService.generateRecommendations(studentId, topicId, score);
        return ResponseEntity.ok(ApiResponse.success("Recommendations generated successfully", null));
    }
}
