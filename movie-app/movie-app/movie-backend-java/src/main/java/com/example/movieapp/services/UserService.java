package com.example.movieapp.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.movieapp.model.Movie;
import com.example.movieapp.model.User;
import com.example.movieapp.repository.MovieRepository;
import com.example.movieapp.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       MovieRepository movieRepository,
                       BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.movieRepository = movieRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // ================= FAVS =================

    public User addToFavorites(String username, String movieId) {
        User user = getUserByUsername(username);

        Movie movie = movieRepository.findById(movieId)
                .orElseGet(() -> movieRepository.save(new Movie(movieId)));

        if (user.getFavorites() == null) user.setFavorites(new ArrayList<>());

        if (!user.getFavorites().contains(movie)) {
            user.getFavorites().add(movie);
            userRepository.save(user);
        }
        return user;
    }

    public User removeFromFavorites(String username, String movieId) {
        User user = getUserByUsername(username);

        movieRepository.findById(movieId).ifPresent(m -> {
            if (user.getFavorites() != null && user.getFavorites().remove(m)) {
                userRepository.save(user);
            }
        });
        return user;
    }

    public List<Movie> getFavorites(String username) {
        User user = getUserByUsername(username);
        return user.getFavorites() != null ? user.getFavorites() : new ArrayList<>();
    }

    // ================= WATCHED =================

    public User addToWatched(String username, String movieId) {
        User user = getUserByUsername(username);

        Movie movie = movieRepository.findById(movieId)
                .orElseGet(() -> movieRepository.save(new Movie(movieId)));

        if (user.getWatched() == null) user.setWatched(new ArrayList<>());

        if (!user.getWatched().contains(movie)) {
            user.getWatched().add(movie);
            userRepository.save(user);
        }
        return user;
    }

    public User removeFromWatched(String username, String movieId) {
        User user = getUserByUsername(username);

        movieRepository.findById(movieId).ifPresent(m -> {
            if (user.getWatched() != null && user.getWatched().remove(m)) {
                userRepository.save(user);
            }
        });
        return user;
    }

    public List<Movie> getWatched(String username) {
        User user = getUserByUsername(username);
        return user.getWatched() != null ? user.getWatched() : new ArrayList<>();
    }

    // ================= PROFILE =================

    public User getProfile(String username) {
        return getUserByUsername(username);
    }

    public User updateProfile(String username, User updatedUser) {
        User user = getUserByUsername(username);

        // Only update safe fields
        if (updatedUser.getEmail() != null) {
            user.setEmail(updatedUser.getEmail());
        }
        if (updatedUser.getUsername() != null) {
            user.setUsername(updatedUser.getUsername());
        }
        // Add other fields you want editable (e.g. displayName)

        return userRepository.save(user);
    }

    public User changePassword(String username, String currentPassword, String newPassword) {
        User user = getUserByUsername(username);

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        return user;
    }

    public void deleteAccount(String username) {
        User user = getUserByUsername(username);
        userRepository.delete(user);
    }

    // ================= PRIVATE HELPER =================

    private User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }
}
