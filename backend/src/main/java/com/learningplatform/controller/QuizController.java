package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.dto.QuizResultResponse;
import com.learningplatform.dto.QuizSubmitRequest;
import com.learningplatform.entity.Question;
import com.learningplatform.entity.Quiz;
import com.learningplatform.entity.QuizAttempt;
import com.learningplatform.service.QuizService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Quiz>>> getQuizzes(
            @RequestParam(required = false) Long classId,
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long topicId) {
        List<Quiz> quizzes;
        if (topicId != null) {
            quizzes = quizService.getQuizzesByTopic(topicId);
        } else if (subjectId != null) {
            quizzes = quizService.getQuizzesBySubject(subjectId);
        } else if (classId != null) {
            quizzes = quizService.getQuizzesByClass(classId);
        } else {
            quizzes = quizService.getAllQuizzes();
        }
        return ResponseEntity.ok(ApiResponse.success(quizzes));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Quiz>> getQuiz(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(quizService.getQuiz(id)));
    }

    @GetMapping("/{id}/questions")
    public ResponseEntity<ApiResponse<List<Question>>> getQuizQuestions(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(quizService.getQuizQuestions(id)));
    }

    @PostMapping("/submit")
    public ResponseEntity<ApiResponse<QuizResultResponse>> submitQuiz(@RequestBody QuizSubmitRequest request) {
        QuizResultResponse result = quizService.submitQuiz(request);
        return ResponseEntity.ok(ApiResponse.success("Quiz submitted successfully", result));
    }

    @GetMapping("/attempts/student/{studentId}")
    public ResponseEntity<ApiResponse<List<QuizAttempt>>> getStudentAttempts(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success(quizService.getStudentAttempts(studentId)));
    }

    @GetMapping("/performance/student/{studentId}")
    public ResponseEntity<ApiResponse<List<Object[]>>> getTopicWisePerformance(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success(quizService.getTopicWisePerformance(studentId)));
    }
}
