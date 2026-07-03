package com.example.movieapp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.movieapp.dto.ChangePasswordRequest;
import com.example.movieapp.dto.MovieActionRequest;
import com.example.movieapp.model.Movie;
import com.example.movieapp.model.User;
import com.example.movieapp.services.UserService;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // ===== Favorites =====
    @GetMapping("/favorites")
    public Map<String, Object> getFavorites(@AuthenticationPrincipal UserDetails userDetails) {
        List<Movie> favorites = userService.getFavorites(userDetails.getUsername());
        return Map.of("data", favorites);
    }

    @PostMapping("/favorites")
    public Map<String, Object> addFavorite(@AuthenticationPrincipal UserDetails userDetails,
                                           @RequestBody MovieActionRequest request) {
        List<Movie> favorites = userService.addToFavorites(userDetails.getUsername(), request.getMovieId())
                                           .getFavorites();
        return Map.of("data", favorites);
    }

    @DeleteMapping("/favorites/{movieId}")
    public Map<String, Object> removeFavorite(@AuthenticationPrincipal UserDetails userDetails,
                                              @PathVariable String movieId) {
        List<Movie> favorites = userService.removeFromFavorites(userDetails.getUsername(), movieId)
                                           .getFavorites();
        return Map.of("data", favorites);
    }

    // ===== Watched =====
    @GetMapping("/watched")
    public Map<String, Object> getWatched(@AuthenticationPrincipal UserDetails userDetails) {
        List<Movie> watched = userService.getWatched(userDetails.getUsername());
        return Map.of("data", watched);
    }

    @PostMapping("/watched")
    public Map<String, Object> addWatched(@AuthenticationPrincipal UserDetails userDetails,
                                          @RequestBody MovieActionRequest request) {
        List<Movie> watched = userService.addToWatched(userDetails.getUsername(), request.getMovieId())
                                         .getWatched();
        return Map.of("data", watched);
    }

    @DeleteMapping("/watched/{movieId}")
    public Map<String, Object> removeWatched(@AuthenticationPrincipal UserDetails userDetails,
                                             @PathVariable String movieId) {
        List<Movie> watched = userService.removeFromWatched(userDetails.getUsername(), movieId)
                                         .getWatched();
        return Map.of("data", watched);
    }

    // ===== Profile =====
    @GetMapping("/profile")
    public Map<String, Object> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userService.getProfile(userDetails.getUsername());
        return Map.of(
            "username", user.getUsername(),
            "email", user.getEmail(),
            "role", user.getRole()
        );
    }

    @PutMapping("/profile")
    public Map<String, Object> updateProfile(@AuthenticationPrincipal UserDetails userDetails,
                                             @RequestBody User updatedUser) {
        User user = userService.updateProfile(userDetails.getUsername(), updatedUser);
        return Map.of(
            "username", user.getUsername(),
            "email", user.getEmail(),
            "role", user.getRole()
        );
    }

    // ===== Change Password =====
    @PutMapping("/change-password")
    public Map<String, Object> changePassword(@AuthenticationPrincipal UserDetails userDetails,
                                              @RequestBody ChangePasswordRequest request) {
        userService.changePassword(
            userDetails.getUsername(),
            request.getCurrentPassword(),
            request.getNewPassword()
        );
        return Map.of("message", "Password changed successfully");
    }

    // ===== Delete Account =====
    @DeleteMapping("/profile")
    public Map<String, Object> deleteAccount(@AuthenticationPrincipal UserDetails userDetails) {
        userService.deleteAccount(userDetails.getUsername());
        return Map.of("message", "Account deleted successfully");
    }
}
