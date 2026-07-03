import {
  Box,
  Container,
  Typography,
  Button,
  Rating,
  Chip,
  Skeleton,
  Stack,
  useMediaQuery,
  useTheme,
  Snackbar,
  Alert,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Favorite, FavoriteBorder, Visibility, VisibilityOff } from "@mui/icons-material";
import { movieApi } from "../services/api";
import {
  getFavorites,
  getWatched,
  addToFavorites,
  removeFromFavorites,
  addToWatched,
  removeFromWatched,
} from "../services/movieService";
import MovieCard from "../components/MovieCard";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  genres: { id: number; name: string }[];
};

type MovieSummary = {
  id: number;
  title: string;
  poster_path: string | null;
};

type Trailer = {
  id: string;
  key: string; // YouTube video key
  name: string;
  site: string;
  type: string;
};

export default function MovieDetailsPage() {
  const { id } = useParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<MovieSummary[]>([]);
  const [similar, setSimilar] = useState<MovieSummary[]>([]);
  const [trailers, setTrailers] = useState<Trailer[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatched, setIsWatched] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const [movieRes, recRes, simRes, trailerRes] = await Promise.all([
          movieApi.get(`/details/${id}`),
          movieApi.get(`/recommendations/${id}`),
          movieApi.get(`/similar/${id}`),
          movieApi.get(`/trailers/${id}`),
        ]);

        const movieData = movieRes.data.data;
        setMovie(movieData);
        setRecommendations(recRes.data.data.results);
        setSimilar(simRes.data.data.results);
        setTrailers(trailerRes.data.data.results || []);

        const token = localStorage.getItem("token");
        if (token) {
          // Check favorite and watched status in parallel
          const [favList, watchedList] = await Promise.all([
            getFavorites(),
            getWatched(),
          ]);

          const currentMovieId = Number(id);
          const isFav = favList?.some((fav: any) => fav && Number(fav.id) === currentMovieId);
          const hasWatched = watchedList?.some((watched: any) => watched && Number(watched.id) === currentMovieId);

          setIsFavorite(isFav || false);
          setIsWatched(hasWatched || false);
        }
      } catch (error) {
        console.error("Failed to load movie details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      window.scrollTo(0, 0);
      // Reset state immediately when ID changes to ensure correct status for the new movie
      setMovie(null);
      setIsFavorite(false);
      setIsWatched(false);
      fetchAll();
    }
  }, [id]);

  const handleToggleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setSnackbar({ open: true, message: "Login is required to add favorites", severity: "error" });
      return;
    }

    if (!movie) return;

    try {
      if (isFavorite) {
        await removeFromFavorites(movie.id);
        setSnackbar({ open: true, message: "Removed from favorites", severity: "success" });
        setIsFavorite(false);
      } else {
        await addToFavorites(movie.id);
        setSnackbar({ open: true, message: "Added to favorites", severity: "success" });
        setIsFavorite(true);
      }
    } catch (err: any) {
      console.error("Favorite toggle failed:", err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Something went wrong.",
        severity: "error",
      });
    }
  };

  const handleToggleWatched = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setSnackbar({ open: true, message: "Login is required to manage watched list", severity: "error" });
      return;
    }

    if (!movie) return;

    try {
      if (isWatched) {
        await removeFromWatched(movie.id);
        setSnackbar({ open: true, message: "Removed from watched list", severity: "success" });
        setIsWatched(false);
      } else {
        await addToWatched(movie.id);
        setSnackbar({ open: true, message: "Added to watched list", severity: "success" });
        setIsWatched(true);
      }
    } catch (err: any) {
      console.error("Watched toggle failed:", err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Something went wrong.",
        severity: "error",
      });
    }
  };

  const renderMovieList = (title: string, movies: MovieSummary[]) => (
    <Box sx={{ mt: 5 }}>
      <Typography variant="h6" gutterBottom color="white">
        {title}
      </Typography>
      <Box sx={{ display: "flex", overflowX: "auto", gap: 2, pb: 1 }}>
        {movies.length > 0 ? (
          movies.map((m) => (
            <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} />
          ))
        ) : (
          <Typography variant="body2" color="white">No movies found.</Typography>
        )}
      </Box>
    </Box>
  );

  const renderTrailers = () => (
    <Box sx={{ mt: 5 }}>
      <Typography variant="h6" gutterBottom color="white">
        Trailers
      </Typography>
      <Box sx={{ display: "flex", overflowX: "auto", gap: 2, pb: 1 }}>
        {trailers.length > 0 ? (
          trailers.map((t) => (
            <Box key={t.id} sx={{ minWidth: isMobile ? "100%" : 400 }}>
              <iframe
                width="100%"
                height="225"
                src={`https://www.youtube.com/embed/${t.key}`}
                title={t.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: 8 }}
              />
              <Typography variant="body2" color="white" sx={{ mt: 1 }}>
                {t.name}
              </Typography>
            </Box>
          ))
        ) : (
          <Typography variant="body2" color="white">No trailers available.</Typography>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", backgroundImage: movie?.backdrop_path ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})` : "none", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", "::before": { content: '""', position: "absolute", top: 0, left: 0, width: "100%", height: "100%", bgcolor: "rgba(0, 0, 0, 0.85)", zIndex: 0 } }}>
      <Container sx={{ position: "relative", zIndex: 1, py: 5 }}>
        {loading || !movie ? (
          <Skeleton variant="rectangular" sx={{ height: 400, width: "100%" }} />
        ) : (
          <>
            {/* Movie details */}
            <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 4, mb: 6 }}>
              <Box
                component="img"
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/no-poster.png"
                }
                alt={movie.title}
                sx={{ width: isMobile ? "100%" : "30%", borderRadius: 2, boxShadow: 5, objectFit: "cover", aspectRatio: "2/3" }} />
              <Box sx={{ color: "white", flex: 1 }}>
                <Typography variant="h4" gutterBottom>{movie.title}</Typography>
                <Typography variant="body2" gutterBottom>Release Date: {movie.release_date}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Rating value={movie.vote_average / 2} precision={0.5} readOnly />
                  <Typography sx={{ ml: 1 }}>{movie.vote_average.toFixed(1)}/10</Typography>
                </Box>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  {movie.genres.map((genre) => (
                    <Chip key={genre.id} label={genre.name} color="primary" />
                  ))}
                </Box>
                <Typography variant="body1" sx={{ mb: 3 }}>{movie.overview}</Typography>
                <Stack direction="row" spacing={2}>
                  <Button onClick={handleToggleFavorite} startIcon={isFavorite ? <Favorite /> : <FavoriteBorder />} sx={{ backgroundColor: "rgba(255, 255, 255, 0.08)", border: "1px solid #fff", color: "#fff", borderRadius: "999px", px: 3, py: 1, fontWeight: 500, textTransform: "none", "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.2)" } }}>
                    {isFavorite ? "In Favorites" : "Add to Favorites"}
                  </Button>
                  <Button
                    onClick={handleToggleWatched}
                    startIcon={isWatched ? <VisibilityOff /> : <Visibility />}
                    sx={{ backgroundColor: "rgba(255, 255, 255, 0.08)", border: "1px solid #fff", color: "#fff", borderRadius: "999px", px: 3, py: 1, fontWeight: 500, textTransform: "none", "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.2)" } }}
                  >
                    {isWatched ? "Watched" : "Add to Watched"}
                  </Button>
                </Stack>
              </Box>
            </Box>

            {/* Similar, Recommended, and Trailers */}
            {renderTrailers()}
            {renderMovieList("Similar Movies", similar)}
            {renderMovieList("Recommended Movies", recommendations)}
          </>
        )}
      </Container> 
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
