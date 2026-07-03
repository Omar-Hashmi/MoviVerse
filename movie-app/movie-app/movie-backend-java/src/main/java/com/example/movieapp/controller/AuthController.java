package com.example.movieapp.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.movieapp.dto.AuthResponse;
import com.example.movieapp.dto.LoginRequest;
import com.example.movieapp.dto.ResetPasswordRequest;
import com.example.movieapp.dto.SignupRequest;
import com.example.movieapp.services.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) { 
        this.authService = authService; 
    }

    @PostMapping("/signup")
    public AuthResponse signup(@RequestBody SignupRequest request) {
        return authService.signup(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    // ✅ Password reset endpoint
    @PostMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordRequest request, Authentication authentication) {
        // Use authenticated username from JWT
        String username = authentication.getName();
        authService.resetPassword(username, request);
        return "Password updated successfully";
    }
}
