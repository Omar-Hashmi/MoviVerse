package com.example.movieapp.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.movieapp.constants.Messages;
import com.example.movieapp.services.TmdbService;

// Marks this class as a REST controller.
// It tells Spring Boot to handle HTTP requests (GET, POST, etc.) and return data (usually JSON).
@RestController

// Sets a common base URL path for all endpoints in this controller.
// So all routes will start with "/api/movies" (e.g. /api/movies/trending).
@RequestMapping("/api/movies")
public class MovieController {

    // Reference to the service layer that interacts with the TMDB API.
    private final TmdbService tmdbService;

    // Constructor-based dependency injection.
    // Spring automatically provides an instance of TmdbService when creating this controller.
    public MovieController(TmdbService tmdbService) {
        this.tmdbService = tmdbService;
    }

    // ============================================
    // ✅ TRENDING / POPULAR / TOP-RATED / UPCOMING / NOW PLAYING
    // ============================================

    // GET endpoint to fetch trending movies from TMDB API.
    // Example URL: /api/movies/trending?page=1
    @GetMapping("/trending")
    public Map<String, Object> getTrendingMovies(@RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.fetchTrendingMovies(page);
        // Returns a JSON response with success flag, message, and movie data.
        return Map.of("success", true, "message", Messages.TRENDING_MOVIES_FETCHED, "data", data);
    }

    // GET endpoint to fetch popular movies.
    // Example URL: /api/movies/popular?page=1
    @GetMapping("/popular")
    public Map<String, Object> getPopularMovies(@RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.getPopularMovies(page);
        return Map.of("success", true, "message", Messages.POPULAR_MOVIES_FETCHED, "data", data);
    }

    // GET endpoint to fetch top-rated movies.
    // Example URL: /api/movies/top-rated?page=1
    @GetMapping("/top-rated")
    public Map<String, Object> getTopRatedMovies(@RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.getTopRatedMovies(page);
        return Map.of("success", true, "message", Messages.TOP_RATED_FETCHED, "data", data);
    }

    // GET endpoint to fetch upcoming movies.
    // Example URL: /api/movies/upcoming?page=1
    @GetMapping("/upcoming")
    public Map<String, Object> getUpcomingMovies(@RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.getUpcomingMovies(page);
        return Map.of("success", true, "message", Messages.UPCOMING_MOVIES_FETCHED, "data", data);
    }

    // GET endpoint to fetch movies that are currently playing in theaters.
    // Example URL: /api/movies/now-playing?page=1
    @GetMapping("/now-playing")
    public Map<String, Object> getNowPlayingMovies(@RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.getNowPlayingMovies(page);
        return Map.of("success", true, "message", Messages.NOW_PLAYING_FETCHED, "data", data);
    }

    // ============================================
    // ✅ MOVIE DETAILS / SIMILAR / RECOMMENDATIONS
    // ============================================

    // GET endpoint to fetch detailed information about a specific movie by its ID.
    // Example URL: /api/movies/details/550
    @GetMapping("/details/{id}")
    public Map<String, Object> getMovieDetails(@PathVariable int id) {
        var data = tmdbService.getMovieDetails(id);
        return Map.of("success", true, "message", Messages.MOVIE_DETAILS_FETCHED, "data", data);
    }

    // GET endpoint to fetch similar movies (movies like the given one).
    // Example URL: /api/movies/similar/550
    @GetMapping("/similar/{id}")
    public Map<String, Object> getSimilarMovies(@PathVariable int id) {
        var data = tmdbService.getSimilarMovies(id);
        return Map.of("success", true, "message", Messages.SIMILAR_MOVIES_FETCHED, "data", data);
    }

    // GET endpoint to fetch recommended movies for a given movie ID.
    // Example URL: /api/movies/recommendations/550
    @GetMapping("/recommendations/{id}")
    public Map<String, Object> getMovieRecommendations(@PathVariable int id) {
        var data = tmdbService.getMovieRecommendations(id);
        return Map.of("success", true, "message", Messages.RECOMMENDED_MOVIES_FETCHED, "data", data);
    }

    // GET endpoint to fetch trailers for a given movie ID.
    // Example URL: /api/movies/trailers/550
    @GetMapping("/trailers/{id}")
    public Map<String, Object> getMovieTrailers(@PathVariable int id) {
        var data = tmdbService.getMovieTrailers(id);
        return Map.of("success", true, "message", Messages.TRAILERS_FETCHED, "data", data);
    }

    // ============================================
    // ✅ SEARCH MOVIES
    // ============================================

    // GET endpoint to search for movies by a query string.
    // Example URL: /api/movies/search/movie?q=Batman&page=1
    @GetMapping("/search/movie")
    public Map<String, Object> searchMovies(@RequestParam String q, @RequestParam(defaultValue = "1") int page) {
        var data = tmdbService.searchMovies(q, page);
        return Map.of(
                "success", true,
                "message", "Search results for \"" + q + "\"",
                "data", data
        );
    }

    // ============================================
    // ✅ GENRES
    // ============================================

    // GET endpoint to fetch all movie genres.
    // Example URL: /api/movies/genres
    @GetMapping("/genres")
    public Map<String, Object> getMovieGenres() {
        var data = tmdbService.getMovieGenres();
        return Map.of("success", true, "message", Messages.GENRES_FETCHED, "data", data);
    }

}
