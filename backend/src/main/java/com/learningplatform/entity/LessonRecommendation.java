package com.learningplatform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lesson_recommendations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LessonRecommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @ManyToOne
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

    @ManyToOne
    @JoinColumn(name = "quiz_id")
    private Quiz quiz;

    @Enumerated(EnumType.STRING)
    @Column(name = "recommendation_type", nullable = false)
    private RecommendationType recommendationType;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String reason;

    @Column(name = "reason_telugu", columnDefinition = "TEXT")
    private String reasonTelugu;

    @Column(name = "priority_score")
    private Double priorityScore = 0.0;

    @Column(name = "is_completed")
    private boolean isCompleted = false;

    @Column(name = "is_dismissed")
    private boolean isDismissed = false;

    @Column(name = "generated_at")
    private LocalDateTime generatedAt;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @PrePersist
    protected void onCreate() {
        generatedAt = LocalDateTime.now();
    }

    public enum RecommendationType {
        REVISION, NEXT_TOPIC, PRACTICE, REMEDIAL
    }
}
