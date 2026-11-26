package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.entity.SchoolClass;
import com.learningplatform.entity.Subject;
import com.learningplatform.entity.Topic;
import com.learningplatform.repository.SchoolClassRepository;
import com.learningplatform.repository.SubjectRepository;
import com.learningplatform.repository.TopicRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class ClassSubjectController {

    private final SchoolClassRepository classRepository;
    private final SubjectRepository subjectRepository;
    private final TopicRepository topicRepository;

    @GetMapping("/classes")
    public ResponseEntity<ApiResponse<List<SchoolClass>>> getClasses() {
        return ResponseEntity.ok(ApiResponse.success(classRepository.findByIsActiveTrueOrderByClassGrade()));
    }

    @GetMapping("/subjects")
    public ResponseEntity<ApiResponse<List<Subject>>> getSubjects(
            @RequestParam(required = false) Long classId) {
        List<Subject> subjects;
        if (classId != null) {
            subjects = subjectRepository.findBySchoolClassIdAndIsActiveTrueOrderBySubjectName(classId);
        } else {
            subjects = subjectRepository.findAll();
        }
        return ResponseEntity.ok(ApiResponse.success(subjects));
    }

    @GetMapping("/topics")
    public ResponseEntity<ApiResponse<List<Topic>>> getTopics(
            @RequestParam(required = false) Long subjectId,
            @RequestParam(required = false) Long classId) {
        List<Topic> topics;
        if (subjectId != null) {
            topics = topicRepository.findBySubjectIdAndIsActiveTrueOrderBySequenceOrder(subjectId);
        } else if (classId != null) {
            topics = topicRepository.findBySchoolClassIdAndIsActiveTrueOrderBySequenceOrder(classId);
        } else {
            topics = topicRepository.findAll();
        }
        return ResponseEntity.ok(ApiResponse.success(topics));
    }

    @PostMapping("/admin/classes")
    public ResponseEntity<ApiResponse<SchoolClass>> createClass(@RequestBody SchoolClass schoolClass) {
        return ResponseEntity.ok(ApiResponse.success(classRepository.save(schoolClass)));
    }

    @PostMapping("/admin/subjects")
    public ResponseEntity<ApiResponse<Subject>> createSubject(@RequestBody Subject subject) {
        return ResponseEntity.ok(ApiResponse.success(subjectRepository.save(subject)));
    }

    @PostMapping("/admin/topics")
    public ResponseEntity<ApiResponse<Topic>> createTopic(@RequestBody Topic topic) {
        return ResponseEntity.ok(ApiResponse.success(topicRepository.save(topic)));
    }
}
