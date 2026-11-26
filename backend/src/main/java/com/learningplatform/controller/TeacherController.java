package com.learningplatform.controller;

import com.learningplatform.dto.ApiResponse;
import com.learningplatform.service.TeacherService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/teacher")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('TEACHER', 'ADMIN')")
public class TeacherController {

    private final TeacherService teacherService;

    @GetMapping("/{teacherId}/dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard(@PathVariable Long teacherId) {
        return ResponseEntity.ok(ApiResponse.success(teacherService.getTeacherDashboard(teacherId)));
    }

    @GetMapping("/{teacherId}/students")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getStudents(@PathVariable Long teacherId) {
        return ResponseEntity.ok(ApiResponse.success(teacherService.getStudentPerformanceList(teacherId)));
    }

    @GetMapping("/student/{studentId}/details")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentDetails(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success(teacherService.getStudentDetails(studentId)));
    }
}
