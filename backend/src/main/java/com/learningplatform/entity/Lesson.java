package com.learningplatform.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "lessons")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "lesson_title", nullable = false, length = 300)
    private String lessonTitle;

    @Column(name = "lesson_title_telugu", length = 600)
    private String lessonTitleTelugu;

    @ManyToOne
    @JoinColumn(name = "class_id", nullable = false)
    private SchoolClass schoolClass;

    @ManyToOne
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @Column(name = "lesson_description", columnDefinition = "TEXT")
    private String lessonDescription;

    @Column(name = "lesson_description_telugu", columnDefinition = "TEXT")
    private String lessonDescriptionTelugu;

    @Column(name = "lesson_content", nullable = false, columnDefinition = "LONGTEXT")
    private String lessonContent;

    @Column(name = "lesson_content_telugu", columnDefinition = "LONGTEXT")
    private String lessonContentTelugu;

    @Enumerated(EnumType.STRING)
    private Language language = Language.ENGLISH;

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty_level")
    private DifficultyLevel difficultyLevel = DifficultyLevel.MEDIUM;

    @Column(name = "learning_objectives", columnDefinition = "TEXT")
    private String learningObjectives;

    @Column(name = "learning_objectives_telugu", columnDefinition = "TEXT")
    private String learningObjectivesTelugu;

    @Column(name = "duration_minutes")
    private Integer durationMinutes = 30;

    @Column(name = "sequence_order")
    private Integer sequenceOrder = 0;

    @Column(name = "is_active")
    private boolean isActive = true;

    @ManyToOne
    @JoinColumn(name = "created_by")
    private User createdBy;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum Language {
        ENGLISH, TELUGU, BILINGUAL
    }

    public enum DifficultyLevel {
        EASY, MEDIUM, HARD
    }
}
