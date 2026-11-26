package com.learningplatform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizResultResponse {
    private Long attemptId;
    private Long quizId;
    private String quizTitle;
    private String topicName;
    private int totalQuestions;
    private int correctAnswers;
    private double scorePercentage;
    private boolean isPassed;
    private int passingScore;
    private int timeTakenSeconds;
    private LocalDateTime completedAt;
    private List<QuestionResult> questionResults;
    private String performanceFeedback;
    private String performanceFeedbackTelugu;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class QuestionResult {
        private Long questionId;
        private String questionText;
        private String selectedOption;
        private String correctOption;
        private boolean isCorrect;
        private String explanation;
        private String explanationTelugu;
    }
}
