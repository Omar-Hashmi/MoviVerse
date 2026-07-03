package com.example.movieapp.dto;

public class MovieActionRequest {
    private String movieId;

    public String getMovieId() { return movieId; }
    public void setMovieId(String movieId) { this.movieId = movieId; }
}
// DTO for handling movie actions (e.g., adding to favorites, watching, etc.)