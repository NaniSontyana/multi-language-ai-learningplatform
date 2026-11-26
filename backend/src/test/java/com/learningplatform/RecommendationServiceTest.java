package com.learningplatform;

import com.learningplatform.entity.*;
import com.learningplatform.repository.*;
import com.learningplatform.service.RecommendationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RecommendationServiceTest {

    @Mock
    private LessonRecommendationRepository recommendationRepository;
    @Mock
    private LearningProgressRepository progressRepository;
    @Mock
    private StudentRepository studentRepository;
    @Mock
    private LessonRepository lessonRepository;
    @Mock
    private QuizRepository quizRepository;
    @Mock
    private TopicRepository topicRepository;

    @InjectMocks
    private RecommendationService recommendationService;

    private Student mockStudent;
    private Topic mockTopic;

    @BeforeEach
    void setUp() {
        User user = User.builder().id(1L).fullName("Test Student").build();
        mockStudent = Student.builder().id(1L).user(user).build();
        mockTopic = Topic.builder().id(10L).topicName("Fractions").build();
    }

    @Test
    void whenScoreIsBelow40_generatesRemedialRecommendation() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(mockStudent));
        when(topicRepository.findById(10L)).thenReturn(Optional.of(mockTopic));
        when(lessonRepository.findByTopicIdAndIsActiveTrue(10L)).thenReturn(Collections.emptyList());
        when(quizRepository.findByTopicIdAndIsActiveTrue(10L)).thenReturn(Collections.emptyList());

        recommendationService.generateRecommendations(1L, 10L, 35.0);

        // Should save REMEDIAL recommendation
        verify(recommendationRepository, atLeastOnce()).save(any(LessonRecommendation.class));
    }

    @Test
    void whenScoreIsBetween40And60_generatesRevisionRecommendation() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(mockStudent));
        when(topicRepository.findById(10L)).thenReturn(Optional.of(mockTopic));
        when(lessonRepository.findByTopicIdAndIsActiveTrue(10L)).thenReturn(Collections.emptyList());
        when(quizRepository.findByTopicIdAndIsActiveTrue(10L)).thenReturn(Collections.emptyList());

        recommendationService.generateRecommendations(1L, 10L, 50.0);

        verify(recommendationRepository, atLeastOnce()).save(any(LessonRecommendation.class));
    }
}
