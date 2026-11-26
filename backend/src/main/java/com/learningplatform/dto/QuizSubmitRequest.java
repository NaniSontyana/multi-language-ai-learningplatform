package com.learningplatform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QuizSubmitRequest {
    private Long quizId;
    private Long studentId;
    private List<AnswerEntry> answers;
    private Integer timeTakenSeconds;
    private boolean isOfflineAttempt;
    private LocalDateTime offlineCompletedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnswerEntry {
        private Long questionId;
        private String selectedOption;
    }
}
