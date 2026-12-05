package com.example.jobportal_api.dto;

public record LoginResponseDto(String message, UserDto user, String jwtToken) {
}
