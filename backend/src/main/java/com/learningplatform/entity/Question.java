package com.learningplatform.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "questions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "quiz_id", nullable = false)
    private Quiz quiz;

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @Column(name = "question_text", nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(name = "question_text_telugu", columnDefinition = "TEXT")
    private String questionTextTelugu;

    @Column(name = "option_a", nullable = false, length = 500)
    private String optionA;

    @Column(name = "option_b", nullable = false, length = 500)
    private String optionB;

    @Column(name = "option_c", nullable = false, length = 500)
    private String optionC;

    @Column(name = "option_d", nullable = false, length = 500)
    private String optionD;

    @Column(name = "option_a_telugu", length = 1000)
    private String optionATelugu;

    @Column(name = "option_b_telugu", length = 1000)
    private String optionBTelugu;

    @Column(name = "option_c_telugu", length = 1000)
    private String optionCTelugu;

    @Column(name = "option_d_telugu", length = 1000)
    private String optionDTelugu;

    @Enumerated(EnumType.STRING)
    @Column(name = "correct_option", nullable = false)
    private Option correctOption;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "explanation_telugu", columnDefinition = "TEXT")
    private String explanationTelugu;

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty_level")
    private DifficultyLevel difficultyLevel = DifficultyLevel.MEDIUM;

    private Integer marks = 1;

    @Column(name = "sequence_order")
    private Integer sequenceOrder = 0;

    @Column(name = "is_active")
    private boolean isActive = true;

    public enum Option {
        A, B, C, D
    }

    public enum DifficultyLevel {
        EASY, MEDIUM, HARD
    }
}
