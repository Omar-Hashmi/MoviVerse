package com.example.movieapp.constants;

public class Messages {

    // ✅ Movies & TMDb - Success Messages
    public static final String TRENDING_MOVIES_FETCHED = "Trending movies fetched successfully";
    public static final String NOW_PLAYING_FETCHED = "Now playing movies fetched successfully";
    public static final String SIMILAR_MOVIES_FETCHED = "Similar movies fetched successfully";
    public static final String RECOMMENDED_MOVIES_FETCHED = "Recommended movies fetched successfully";
    public static final String TMDB_SEARCH_SUCCESS = "Movies searched successfully";
    public static final String MOVIE_DETAILS_FETCHED = "Movie details fetched successfully";
    public static final String POPULAR_MOVIES_FETCHED = "Popular movies fetched successfully";
    public static final String TOP_RATED_FETCHED = "Top rated movies fetched successfully";
    public static final String UPCOMING_MOVIES_FETCHED = "Upcoming movies fetched successfully";
    public static final String GENRES_FETCHED = "Movie genres fetched successfully";
    public static final String TRAILERS_FETCHED = "Movie trailers fetched successfully";

    // ✅ Movies & TMDb - Error Messages
    public static final String TMDB_FETCH_ERROR = "Failed to fetch movies from TMDB";
    public static final String TMDB_SEARCH_ERROR = "Failed to search movies from TMDB";
    public static final String MOVIE_DETAILS_ERROR = "Failed to fetch movie details";
    public static final String TOP_RATED_ERROR = "Failed to fetch top rated movies";
    public static final String UPCOMING_MOVIES_ERROR = "Failed to fetch upcoming movies";
    public static final String POPULAR_MOVIES_ERROR = "Failed to fetch popular movies";
    public static final String NOW_PLAYING_ERROR = "Failed to fetch now playing movies";
    public static final String SIMILAR_MOVIES_ERROR = "Failed to fetch similar movies";
    public static final String RECOMMENDED_MOVIES_FETCH_ERROR = "Failed to fetch recommendations";
    public static final String TRAILERS_FETCH_ERROR = "Failed to fetch movie trailers";
    public static final String GENRES_FETCH_ERROR = "Failed to fetch movie genres";
    public static final String MOVIE_NOT_FOUND = "Movie not found";
    public static final String QUERY_REQUIRED = "Search query is required";

    // ✅ Server
    public static String SERVER_START(int port) {
        return "Server running on http://localhost:" + port;
    }
}
