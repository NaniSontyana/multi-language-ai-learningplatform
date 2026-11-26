package com.learningplatform.service;

import com.learningplatform.entity.*;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Recommendation Engine Service
 *
 * This service uses a transparent, rule-based recommendation algorithm.
 * The rules are:
 * 1. Score < 40%: REMEDIAL - assign remedial lesson + quiz for same topic
 * 2. Score 40-59%: REVISION - assign revision lesson + extra practice quiz
 * 3. Score 60-74%: PRACTICE - recommend practice quiz for improvement
 * 4. Score >= 75%: NEXT_TOPIC - recommend moving to the next topic
 *
 * Note: This is currently rule-based. ML-based recommendations
 * (using scikit-learn in the Python AI service) will be integrated
 * when sufficient student data (>50 students, >3 months) is available.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class RecommendationService {

    private static final double REMEDIAL_THRESHOLD = 40.0;
    private static final double REVISION_THRESHOLD = 60.0;
    private static final double PRACTICE_THRESHOLD = 75.0;

    private final LessonRecommendationRepository recommendationRepository;
    private final LearningProgressRepository progressRepository;
    private final QuizAttemptRepository attemptRepository;
    private final StudentRepository studentRepository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;
    private final TopicRepository topicRepository;

    public void generateRecommendations(Long studentId, Long topicId, double score) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));

        Topic topic = topicRepository.findById(topicId)
            .orElseThrow(() -> new RuntimeException("Topic not found"));

        // Clear existing unfinished recommendations for this topic
        recommendationRepository.deleteByStudentIdAndTopicIdAndIsCompletedFalse(studentId, topicId);

        if (score < REMEDIAL_THRESHOLD) {
            // Remedial: Below 40% - needs immediate help
            createRecommendation(student, topic,
                LessonRecommendation.RecommendationType.REMEDIAL,
                "Your score of " + (int)score + "% in " + topic.getTopicName() +
                    " needs immediate attention. Please study the lesson again carefully.",
                "మీరు " + topic.getTopicName() + " లో " + (int)score +
                    "% స్కోర్ చేశారు. వెంటనే శ్రద్ధ అవసరం. పాఠాన్ని మళ్ళీ శ్రద్ధగా చదవండి.",
                95.0);

            createRecommendation(student, topic,
                LessonRecommendation.RecommendationType.PRACTICE,
                "Practice more questions on " + topic.getTopicName() + " to build confidence.",
                topic.getTopicNameTelugu() + " లో మరిన్ని ప్రశ్నలు అభ్యసించి నమ్మకం పెంచుకోండి.",
                90.0);

        } else if (score < REVISION_THRESHOLD) {
            // Revision: 40-59% - needs to revise
            createRecommendation(student, topic,
                LessonRecommendation.RecommendationType.REVISION,
                "You scored " + (int)score + "% in " + topic.getTopicName() +
                    ". Revise this topic to improve your understanding.",
                "మీరు " + topic.getTopicName() + " లో " + (int)score +
                    "% స్కోర్ చేశారు. అర్థం మెరుగుపరచుకోవడానికి ఈ అంశాన్ని మళ్ళీ చదవండి.",
                80.0);

        } else if (score < PRACTICE_THRESHOLD) {
            // Practice: 60-74% - passed but can improve
            createRecommendation(student, topic,
                LessonRecommendation.RecommendationType.PRACTICE,
                "Good work! You scored " + (int)score + "% in " + topic.getTopicName() +
                    ". Practice more to achieve excellence.",
                "మంచి పని! మీరు " + topic.getTopicName() + " లో " + (int)score +
                    "% స్కోర్ చేశారు. శ్రేష్టత సాధించడానికి మరింత అభ్యసించండి.",
                65.0);

        } else {
            // Next topic: 75%+ - ready for next topic
            recommendNextTopic(student, topic);
        }
    }

    private void createRecommendation(Student student, Topic topic,
                                       LessonRecommendation.RecommendationType type,
                                       String reason, String reasonTelugu, double priority) {
        // Find relevant lesson and quiz
        List<Lesson> lessons = lessonRepository.findByTopicIdAndIsActiveTrue(topic.getId());
        List<Quiz> quizzes = quizRepository.findByTopicIdAndIsActiveTrue(topic.getId());

        LessonRecommendation recommendation = LessonRecommendation.builder()
            .student(student)
            .topic(topic)
            .lesson(lessons.isEmpty() ? null : lessons.get(0))
            .quiz(quizzes.isEmpty() ? null : quizzes.get(0))
            .recommendationType(type)
            .reason(reason)
            .reasonTelugu(reasonTelugu)
            .priorityScore(priority)
            .isCompleted(false)
            .isDismissed(false)
            .build();

        recommendationRepository.save(recommendation);
        log.info("Generated {} recommendation for student {} on topic {}", type, student.getId(), topic.getTopicName());
    }

    private void recommendNextTopic(Student student, Topic topic) {
        // Find the next topic in sequence for this subject
        List<Topic> topics = topicRepository.findBySubjectIdAndIsActiveTrueOrderBySequenceOrder(
            topic.getSubject().getId());

        Topic nextTopic = null;
        for (int i = 0; i < topics.size() - 1; i++) {
            if (topics.get(i).getId().equals(topic.getId())) {
                nextTopic = topics.get(i + 1);
                break;
            }
        }

        if (nextTopic != null) {
            List<Lesson> nextLessons = lessonRepository.findByTopicIdAndIsActiveTrue(nextTopic.getId());
            List<Quiz> nextQuizzes = quizRepository.findByTopicIdAndIsActiveTrue(nextTopic.getId());

            LessonRecommendation recommendation = LessonRecommendation.builder()
                .student(student)
                .topic(nextTopic)
                .lesson(nextLessons.isEmpty() ? null : nextLessons.get(0))
                .quiz(nextQuizzes.isEmpty() ? null : nextQuizzes.get(0))
                .recommendationType(LessonRecommendation.RecommendationType.NEXT_TOPIC)
                .reason("Great job mastering " + topic.getTopicName() +
                    "! You are ready to learn " + nextTopic.getTopicName() + ".")
                .reasonTelugu(topic.getTopicNameTelugu() + " బాగా నేర్చుకున్నారు! " +
                    "మీరు " + nextTopic.getTopicNameTelugu() + " నేర్చుకోవడానికి సిద్ధంగా ఉన్నారు.")
                .priorityScore(70.0)
                .build();

            recommendationRepository.save(recommendation);
        }
    }

    public List<LessonRecommendation> getActiveRecommendations(Long studentId) {
        return recommendationRepository
            .findByStudentIdAndIsCompletedFalseAndIsDismissedFalseOrderByPriorityScoreDesc(studentId);
    }

    public void markRecommendationCompleted(Long recommendationId) {
        LessonRecommendation rec = recommendationRepository.findById(recommendationId)
            .orElseThrow(() -> new RuntimeException("Recommendation not found"));
        rec.setCompleted(true);
        rec.setCompletedAt(LocalDateTime.now());
        recommendationRepository.save(rec);
    }

    public void dismissRecommendation(Long recommendationId) {
        LessonRecommendation rec = recommendationRepository.findById(recommendationId)
            .orElseThrow(() -> new RuntimeException("Recommendation not found"));
        rec.setDismissed(true);
        recommendationRepository.save(rec);
    }

    /**
     * Analyze student's overall weak topics across all subjects
     */
    public List<LearningProgress> getWeakTopics(Long studentId) {
        return progressRepository.findWeakTopicsByStudentId(studentId);
    }
}
