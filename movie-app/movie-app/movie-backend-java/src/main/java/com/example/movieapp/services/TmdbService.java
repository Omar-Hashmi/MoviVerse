package com.example.movieapp.services;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.example.movieapp.constants.Messages;

import java.util.Map;

@Service
public class TmdbService {

    @Value("${tmdb.api.key}")
    private String tmdbApiKey;

    // Dynamically reads the API URL from application.properties instead of hardcoding it!
    @Value("${tmdb.api.url}")
    private String tmdbApiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostConstruct
    public void init() {
        if (tmdbApiKey == null || tmdbApiKey.isBlank()) {
            throw new IllegalStateException("TMDB API Key is missing! Check application.properties");
        }
        if (tmdbApiUrl == null || tmdbApiUrl.isBlank()) {
            throw new IllegalStateException("TMDB API URL is missing! Check application.properties");
        }

        System.out.println("===========================================");
        System.out.println("TMDB API Service Configurations Loaded");
        System.out.println("Base URL:   " + tmdbApiUrl);
        System.out.println("Key Length: " + tmdbApiKey.length());
        System.out.println("===========================================");
    }

    private Map<String, Object> fetchFromTMDB(
            String endpoint,
            String errorMessage,
            Map<String, Object> params) {

        try {

            // Uses the dynamic tmdbApiUrl variable here
            UriComponentsBuilder builder = UriComponentsBuilder
                    .fromHttpUrl(tmdbApiUrl + endpoint)
                    .queryParam("api_key", tmdbApiKey)
                    .queryParam("language", "en-US");

            if (params != null) {
                params.forEach(builder::queryParam);
            }

            String url = builder.toUriString();

            System.out.println("\n========== TMDB REQUEST ==========");
            System.out.println(url.replace(tmdbApiKey, "********"));
            System.out.println("==================================");

            Map<String, Object> response =
                    restTemplate.getForObject(url, Map.class);

            return response;

        } catch (HttpStatusCodeException e) {

            HttpStatusCode status = e.getStatusCode();

            System.err.println("\n========== TMDB ERROR ==========");
            System.err.println("Status : " + status.value());
            System.err.println("Body   : " + e.getResponseBodyAsString());
            System.err.println("===============================\n");

            throw new RuntimeException(errorMessage, e);

        } catch (RestClientException e) {

            e.printStackTrace();

            throw new RuntimeException(errorMessage, e);
        }
    }

    // -------------------------------------------------
    // Trending
    // -------------------------------------------------

    public Map<String, Object> fetchTrendingMovies(int page) {
        return fetchFromTMDB(
                "/trending/movie/week",
                Messages.TMDB_FETCH_ERROR,
                Map.of("page", page)
        );
    }

    // -------------------------------------------------
    // Categories
    // -------------------------------------------------

    public Map<String, Object> getPopularMovies(int page) {
        return fetchFromTMDB(
                "/movie/popular",
                Messages.POPULAR_MOVIES_ERROR,
                Map.of("page", page)
        );
    }

    public Map<String, Object> getTopRatedMovies(int page) {
        return fetchFromTMDB(
                "/movie/top_rated",
                Messages.TOP_RATED_ERROR,
                Map.of("page", page)
        );
    }

    public Map<String, Object> getUpcomingMovies(int page) {
        return fetchFromTMDB(
                "/movie/upcoming",
                Messages.UPCOMING_MOVIES_ERROR,
                Map.of("page", page)
        );
    }

    public Map<String, Object> getNowPlayingMovies(int page) {
        return fetchFromTMDB(
                "/movie/now_playing",
                Messages.NOW_PLAYING_ERROR,
                Map.of("page", page)
        );
    }

    // -------------------------------------------------
    // Search
    // -------------------------------------------------

    public Map<String, Object> searchMovies(String query, int page) {

        return fetchFromTMDB(
                "/search/movie",
                Messages.TMDB_SEARCH_ERROR,
                Map.of(
                        "query", query,
                        "page", page,
                        "include_adult", false
                )
        );
    }

    // -------------------------------------------------
    // Details
    // -------------------------------------------------

    public Map<String, Object> getMovieDetails(int id) {

        return fetchFromTMDB(
                "/movie/" + id,
                Messages.MOVIE_DETAILS_ERROR,
                Map.of(
                        "append_to_response", "credits,videos"
                )
        );
    }

    public Map<String, Object> getSimilarMovies(int id) {

        return fetchFromTMDB(
                "/movie/" + id + "/similar",
                Messages.SIMILAR_MOVIES_ERROR,
                null
        );
    }

    public Map<String, Object> getMovieRecommendations(int id) {

        return fetchFromTMDB(
                "/movie/" + id + "/recommendations",
                Messages.RECOMMENDED_MOVIES_FETCH_ERROR,
                null
        );
    }

    // -------------------------------------------------
    // Genres
    // -------------------------------------------------

    public Map<String, Object> getMovieGenres() {

        return fetchFromTMDB(
                "/genre/movie/list",
                Messages.GENRES_FETCH_ERROR,
                null
        );
    }

    // -------------------------------------------------
    // Trailers
    // -------------------------------------------------

    public Map<String, Object> getMovieTrailers(int id) {

        return fetchFromTMDB(
                "/movie/" + id + "/videos",
                Messages.TRAILERS_FETCH_ERROR,
                null
        );
    }
}