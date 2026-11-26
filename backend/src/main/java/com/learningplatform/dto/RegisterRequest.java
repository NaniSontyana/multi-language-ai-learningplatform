package com.learningplatform.dto;

import com.learningplatform.entity.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50)
    private String username;

    @NotBlank(message = "Email is required")
    @Email(message = "Valid email is required")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100, message = "Password must be 6-100 characters")
    private String password;

    @NotBlank(message = "Full name is required")
    private String fullName;

    private String phone;
    private User.Role role = User.Role.STUDENT;
    private User.LanguagePreference languagePreference = User.LanguagePreference.ENGLISH;

    // Student-specific fields
    private Long classId;
    private String schoolName;
    private String village;
    private String district;
}
