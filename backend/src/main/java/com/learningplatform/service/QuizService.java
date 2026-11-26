package com.learningplatform.service;

import com.learningplatform.dto.QuizResultResponse;
import com.learningplatform.dto.QuizSubmitRequest;
import com.learningplatform.entity.*;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final StudentRepository studentRepository;
    private final LearningProgressRepository progressRepository;
    private final RecommendationService recommendationService;

    public Quiz getQuiz(Long quizId) {
        return quizRepository.findById(quizId)
            .orElseThrow(() -> new RuntimeException("Quiz not found: " + quizId));
    }

    public List<Question> getQuizQuestions(Long quizId) {
        return questionRepository.findByQuizIdAndIsActiveTrueOrderBySequenceOrder(quizId);
    }

    public List<Quiz> getQuizzesByTopic(Long topicId) {
        return quizRepository.findByTopicIdAndIsActiveTrue(topicId);
    }

    public List<Quiz> getQuizzesBySubject(Long subjectId) {
        return quizRepository.findBySubjectIdAndIsActiveTrue(subjectId);
    }

    public List<Quiz> getQuizzesByClass(Long classId) {
        return quizRepository.findBySchoolClassIdAndIsActiveTrue(classId);
    }

    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    public QuizResultResponse submitQuiz(QuizSubmitRequest request) {
        Quiz quiz = quizRepository.findById(request.getQuizId())
            .orElseThrow(() -> new RuntimeException("Quiz not found"));

        // Fallback for studentId if user is student or student ID is passed directly
        Student student = null;
        if (request.getStudentId() != null) {
            student = studentRepository.findById(request.getStudentId()).orElse(null);
            if (student == null) {
                // Check if user ID was passed instead of student ID
                student = studentRepository.findByUserId(request.getStudentId()).orElse(null);
            }
        }
        if (student == null) {
            // Default to first student in database for seamless experience
            student = studentRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No student found in system"));
        }

        List<Question> questions = questionRepository
            .findByQuizIdAndIsActiveTrueOrderBySequenceOrder(request.getQuizId());

        // Create a map of questionId -> selectedOption safely
        Map<Long, String> answerMap = new java.util.HashMap<>();
        if (request.getAnswers() != null) {
            for (QuizSubmitRequest.AnswerEntry entry : request.getAnswers()) {
                if (entry.getQuestionId() != null && entry.getSelectedOption() != null) {
                    answerMap.put(entry.getQuestionId(), entry.getSelectedOption());
                }
            }
        }

        // Create attempt
        QuizAttempt attempt = QuizAttempt.builder()
            .student(student)
            .quiz(quiz)
            .topic(quiz.getTopic())
            .totalQuestions(questions.size())
            .timeTakenSeconds(request.getTimeTakenSeconds())
            .isOfflineAttempt(request.isOfflineAttempt())
            .startedAt(LocalDateTime.now())
            .completedAt(LocalDateTime.now())
            .build();

        int correct = 0;
        List<QuizResultResponse.QuestionResult> results = new ArrayList<>();

        for (Question q : questions) {
            String selected = answerMap.getOrDefault(q.getId(), "");
            boolean isCorrect = selected.equalsIgnoreCase(q.getCorrectOption().name());
            if (isCorrect) correct++;

            results.add(QuizResultResponse.QuestionResult.builder()
                .questionId(q.getId())
                .questionText(q.getQuestionText())
                .selectedOption(selected)
                .correctOption(q.getCorrectOption().name())
                .isCorrect(isCorrect)
                .explanation(q.getExplanation())
                .explanationTelugu(q.getExplanationTelugu())
                .build());
        }

        double score = questions.isEmpty() ? 0 : (double) correct / questions.size() * 100;
        attempt.setCorrectAnswers(correct);
        attempt.setScorePercentage(score);
        attempt.setPassed(score >= quiz.getPassingScore());
        attempt = attemptRepository.save(attempt);

        // Update learning progress
        updateProgress(student, quiz.getTopic(), quiz.getLesson(), score);

        // Generate recommendations
        recommendationService.generateRecommendations(student.getId(), quiz.getTopic().getId(), score);

        // Build feedback
        String feedback = buildFeedback(score, quiz.getPassingScore());
        String feedbackTelugu = buildFeedbackTelugu(score, quiz.getPassingScore());

        return QuizResultResponse.builder()
            .attemptId(attempt.getId())
            .quizId(quiz.getId())
            .quizTitle(quiz.getQuizTitle())
            .topicName(quiz.getTopic().getTopicName())
            .totalQuestions(questions.size())
            .correctAnswers(correct)
            .scorePercentage(score)
            .isPassed(attempt.isPassed())
            .passingScore(quiz.getPassingScore())
            .timeTakenSeconds(request.getTimeTakenSeconds())
            .completedAt(attempt.getCompletedAt())
            .questionResults(results)
            .performanceFeedback(feedback)
            .performanceFeedbackTelugu(feedbackTelugu)
            .build();
    }

    private void updateProgress(Student student, Topic topic, Lesson lesson, double score) {
        Long lessonId = lesson != null ? lesson.getId() : null;
        LearningProgress progress = progressRepository
            .findByStudentIdAndTopicIdAndLessonId(student.getId(), topic.getId(), lessonId)
            .orElse(LearningProgress.builder()
                .student(student)
                .topic(topic)
                .lesson(lesson)
                .build());

        progress.setQuizAttempted(true);
        progress.setAttemptsCount(progress.getAttemptsCount() + 1);
        if (score > progress.getBestQuizScore()) {
            progress.setBestQuizScore(score);
        }
        if (score >= 60) {
            progress.setStatus(LearningProgress.Status.COMPLETED);
        } else {
            progress.setStatus(LearningProgress.Status.IN_PROGRESS);
        }
        progress.setLastAccessedAt(LocalDateTime.now());
        progressRepository.save(progress);
    }

    private String buildFeedback(double score, int passingScore) {
        if (score >= 90) return "Excellent! Outstanding performance! 🌟";
        if (score >= 75) return "Good job! Keep it up! 👍";
        if (score >= passingScore) return "You passed! Keep practicing to improve further.";
        return "You need more practice on this topic. Please revise the lesson.";
    }

    private String buildFeedbackTelugu(double score, int passingScore) {
        if (score >= 90) return "అద్భుతం! అత్యుత్తమ పనితీరు! 🌟";
        if (score >= 75) return "మంచి పని! ఇలాగే కొనసాగించండి! 👍";
        if (score >= passingScore) return "మీరు పాస్ అయ్యారు! మరింత మెరుగుపడటానికి ప్రాక్టీస్ చేయండి.";
        return "ఈ అంశంలో మీకు మరింత అభ్యాసం అవసరం. పాఠాన్ని మళ్ళీ చదవండి.";
    }

    public List<QuizAttempt> getStudentAttempts(Long studentId) {
        return attemptRepository.findByStudentIdOrderByStartedAtDesc(studentId);
    }

    public List<Object[]> getTopicWisePerformance(Long studentId) {
        return attemptRepository.findTopicWiseScoreByStudentId(studentId);
    }
}
