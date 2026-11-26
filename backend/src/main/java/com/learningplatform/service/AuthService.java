package com.learningplatform.service;

import com.learningplatform.dto.AuthResponse;
import com.learningplatform.dto.LoginRequest;
import com.learningplatform.dto.RegisterRequest;
import com.learningplatform.entity.SchoolClass;
import com.learningplatform.entity.Student;
import com.learningplatform.entity.Teacher;
import com.learningplatform.entity.User;
import com.learningplatform.repository.SchoolClassRepository;
import com.learningplatform.repository.StudentRepository;
import com.learningplatform.repository.TeacherRepository;
import com.learningplatform.repository.UserRepository;
import com.learningplatform.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final SchoolClassRepository classRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already taken: " + request.getUsername());
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered: " + request.getEmail());
        }

        User user = User.builder()
            .username(request.getUsername())
            .email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword()))
            .fullName(request.getFullName())
            .phone(request.getPhone())
            .role(request.getRole() != null ? request.getRole() : User.Role.STUDENT)
            .languagePreference(request.getLanguagePreference() != null ?
                request.getLanguagePreference() : User.LanguagePreference.ENGLISH)
            .isActive(true)
            .build();

        user = userRepository.save(user);

        Long studentId = null;
        Long teacherId = null;

        if (user.getRole() == User.Role.STUDENT) {
            SchoolClass schoolClass = null;
            if (request.getClassId() != null) {
                schoolClass = classRepository.findById(request.getClassId()).orElse(null);
            }

            Student student = Student.builder()
                .user(user)
                .schoolClass(schoolClass)
                .schoolName(request.getSchoolName())
                .village(request.getVillage())
                .district(request.getDistrict())
                .state("Andhra Pradesh")
                .build();

            student = studentRepository.save(student);
            studentId = student.getId();
        } else if (user.getRole() == User.Role.TEACHER) {
            Teacher teacher = Teacher.builder()
                .user(user)
                .build();
            teacher = teacherRepository.save(teacher);
            teacherId = teacher.getId();
        }

        String token = jwtTokenProvider.generateToken(user.getUsername());

        return AuthResponse.builder()
            .token(token)
            .tokenType("Bearer")
            .userId(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .fullName(user.getFullName())
            .role(user.getRole())
            .languagePreference(user.getLanguagePreference())
            .studentId(studentId)
            .teacherId(teacherId)
            .build();
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getUsernameOrEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = jwtTokenProvider.generateToken(authentication);

        User user = userRepository.findByUsernameOrEmail(
            request.getUsernameOrEmail(), request.getUsernameOrEmail()
        ).orElseThrow(() -> new RuntimeException("User not found"));

        Long studentId = null;
        Long teacherId = null;

        if (user.getRole() == User.Role.STUDENT) {
            studentId = studentRepository.findByUserId(user.getId())
                .map(Student::getId).orElse(null);
        } else if (user.getRole() == User.Role.TEACHER) {
            teacherId = teacherRepository.findByUserId(user.getId())
                .map(Teacher::getId).orElse(null);
        }

        return AuthResponse.builder()
            .token(token)
            .tokenType("Bearer")
            .userId(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .fullName(user.getFullName())
            .role(user.getRole())
            .languagePreference(user.getLanguagePreference())
            .studentId(studentId)
            .teacherId(teacherId)
            .build();
    }

    public User getCurrentUser(String username) {
        return userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
