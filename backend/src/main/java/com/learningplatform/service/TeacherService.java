package com.learningplatform.service;

import com.learningplatform.entity.*;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final QuizAttemptRepository attemptRepository;
    private final LearningProgressRepository progressRepository;
    private final UserRepository userRepository;

    public Map<String, Object> getTeacherDashboard(Long teacherId) {
        Teacher teacher = teacherRepository.findById(teacherId)
            .orElseThrow(() -> new RuntimeException("Teacher not found"));

        List<Student> students = studentRepository.findStudentsByTeacherId(teacherId);

        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("teacherName", teacher.getUser().getFullName());
        dashboard.put("totalStudents", students.size());

        // Active students (accessed in last 7 days) - simplified
        long activeStudents = students.stream()
            .filter(s -> {
                List<LearningProgress> progresses = progressRepository.findByStudentIdOrderByLastAccessedAtDesc(s.getId());
                if (progresses.isEmpty()) return false;
                LocalDateTime lastAccess = progresses.get(0).getLastAccessedAt();
                return lastAccess != null &&
                    lastAccess.isAfter(LocalDateTime.now().minusDays(7));
            })
            .count();
        dashboard.put("activeStudents", activeStudents);

        // Students needing support (average score < 50%)
        List<Map<String, Object>> studentsNeedingSupport = new ArrayList<>();
        for (Student s : students) {
            Optional<Double> avg = attemptRepository.findAverageScoreByStudentId(s.getId());
            if (avg.isPresent() && avg.get() < 50.0) {
                Map<String, Object> studentInfo = new HashMap<>();
                studentInfo.put("studentId", s.getId());
                studentInfo.put("name", s.getUser().getFullName());
                studentInfo.put("village", s.getVillage());
                studentInfo.put("averageScore", avg.get());
                studentsNeedingSupport.add(studentInfo);
            }
        }
        dashboard.put("studentsNeedingSupport", studentsNeedingSupport);
        dashboard.put("studentsNeedingSupportCount", studentsNeedingSupport.size());

        // Calculate average score across all students
        double totalAvg = students.stream()
            .mapToDouble(s -> attemptRepository.findAverageScoreByStudentId(s.getId()).orElse(0.0))
            .average().orElse(0.0);
        dashboard.put("classAverageScore", Math.round(totalAvg * 100.0) / 100.0);

        // Inactive students (no activity in 7 days)
        long inactiveStudents = students.size() - activeStudents;
        dashboard.put("inactiveStudents", inactiveStudents);

        return dashboard;
    }

    public List<Map<String, Object>> getStudentPerformanceList(Long teacherId) {
        List<Student> students = studentRepository.findStudentsByTeacherId(teacherId);
        List<Map<String, Object>> performanceList = new ArrayList<>();

        for (Student student : students) {
            Map<String, Object> perf = new HashMap<>();
            perf.put("studentId", student.getId());
            perf.put("name", student.getUser().getFullName());
            perf.put("username", student.getUser().getUsername());
            perf.put("village", student.getVillage());
            perf.put("district", student.getDistrict());
            perf.put("schoolName", student.getSchoolName());

            Optional<Double> avg = attemptRepository.findAverageScoreByStudentId(student.getId());
            perf.put("averageScore", avg.orElse(0.0));

            long completedLessons = progressRepository.countCompletedLessonsByStudentId(student.getId());
            perf.put("completedLessons", completedLessons);

            List<LearningProgress> weakTopics = progressRepository.findWeakTopicsByStudentId(student.getId());
            perf.put("weakTopicsCount", weakTopics.size());

            List<LearningProgress> progresses = progressRepository.findByStudentIdOrderByLastAccessedAtDesc(student.getId());
            if (!progresses.isEmpty() && progresses.get(0).getLastAccessedAt() != null) {
                perf.put("lastActive", progresses.get(0).getLastAccessedAt());
                boolean isInactive = progresses.get(0).getLastAccessedAt()
                    .isBefore(LocalDateTime.now().minusDays(7));
                perf.put("isInactive", isInactive);
            } else {
                perf.put("lastActive", null);
                perf.put("isInactive", true);
            }

            performanceList.add(perf);
        }

        return performanceList;
    }

    public Map<String, Object> getStudentDetails(Long studentId) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));

        Map<String, Object> details = new HashMap<>();
        details.put("studentId", student.getId());
        details.put("name", student.getUser().getFullName());
        details.put("email", student.getUser().getEmail());
        details.put("village", student.getVillage());
        details.put("district", student.getDistrict());
        details.put("schoolName", student.getSchoolName());

        List<QuizAttempt> attempts = attemptRepository.findByStudentIdOrderByStartedAtDesc(studentId);
        details.put("quizHistory", attempts);

        List<LearningProgress> progress = progressRepository.findByStudentIdOrderByLastAccessedAtDesc(studentId);
        details.put("learningProgress", progress);

        List<LearningProgress> weakTopics = progressRepository.findWeakTopicsByStudentId(studentId);
        details.put("weakTopics", weakTopics);

        Optional<Double> avgScore = attemptRepository.findAverageScoreByStudentId(studentId);
        details.put("averageScore", avgScore.orElse(0.0));

        return details;
    }
}
