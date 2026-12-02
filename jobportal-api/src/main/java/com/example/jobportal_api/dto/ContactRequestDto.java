package com.example.jobportal_api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.io.Serializable;


public record   ContactRequestDto(

        @NotBlank(message = "Email cannot be empty") //take care of white space also
        @Email(message = "Invalid Email Address")
        String email,
        @NotBlank(message = "Message cannot be empty")
        @Size(min = 5, max = 100, message = "Message must be 5 to 100 characters")
        String message,
        @NotBlank(message = "Name cannot be empty")
        @Size(min = 5, max = 50, message = "Name must be 5 to 50 characters")
        String name,
        @NotBlank(message = "Subject cannot be empty")
        @Size(min = 5, max = 100, message = "Subject must be 5 to 100 characters")
        String subject,
        @NotBlank(message = "UserType cannot be empty")
        @Pattern(regexp = "Job Seeker|Employer|Other", message = "User Type must be one of: Job Seeker, Employer, Other")
        String userType

) implements Serializable {
}