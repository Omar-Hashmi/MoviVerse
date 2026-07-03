import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Paper,
  Fade,
  Button,
  useTheme,
  alpha,
  Stack,
} from "@mui/material";
import {
  Movie as MovieIcon,
  Refresh,
  Search,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { movieApi } from "../services/api";
import { getWatched } from "../services/movieService";
import MovieCard from "../components/MovieCard";
import { AxiosError } from "axios";

type Movie = {
  id: number;
  title: string;
  poster_path?: string;
  posterPath?: string;
  poster?: string;
};

const WatchedPage = () => {
  const [watched, setWatched] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const theme = useTheme();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchWatchedMovies = async (showRefreshIndicator = false) => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      setError(null);
      if (showRefreshIndicator) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      // Step 1: Get the list of watched movies (which may only contain IDs)
      const watchedList = await getWatched();

      // Filter out any null/invalid entries
      const validWatched = (watchedList || []).filter((m: any) => m && m.id);

      // Step 2: Fetch full details for each movie from TMDB via our backend proxy
      const watchedDetailsPromises = validWatched.map((movie: { id: number }) =>
        movieApi.get(`/details/${movie.id}`)
      );

      const watchedDetailsResponses = await Promise.all(watchedDetailsPromises);

      // Step 3: Extract the data and set the state with enriched movie objects
      setWatched(watchedDetailsResponses.map(res => res.data.data));
    } catch (err) {
      console.error("Failed to load watched movies", err);
      // Redirect to login if token is invalid or forbidden
      if (err instanceof AxiosError && (err.response?.status === 401 || err.response?.status === 403)) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      setError("Could not load your watched movies. Please try again later.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWatchedMovies();
    // whenever the token changes (e.g., after a user logs in), ensuring
    // the watched list is fetched.
  }, [token]);

  const handleRefresh = () => {
    fetchWatchedMovies(true);
  };

  const handleBrowseMovies = () => {
    navigate("/");
  };

  // Show login message if no token
  if (!token) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <Visibility sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Access Watched List
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            To view your watched movies, please{" "}
            <RouterLink to="/login" style={{ color: "#90caf9" }}>
              login
            </RouterLink>
            .
          </Typography>
          <Button variant="contained" onClick={() => navigate("/login")}>
            Go to Login
          </Button>
        </Paper>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "50vh",
            gap: 3,
          }}
        >
          <CircularProgress
            size={56}
            thickness={4}
            sx={{ color: theme.palette.primary.main }}
          />
          <Typography variant="h6" color="text.secondary">
            Loading your watched movies...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Fade in>
          <Box>
            <Alert
              severity="error"
              sx={{
                borderRadius: 2,
                boxShadow: theme.shadows[3],
                mb: 3,
              }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={handleRefresh}
                  startIcon={<Refresh />}
                >
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          </Box>
        </Fade>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Fade in timeout={800}>
        <Box>
          {/* Header Section */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              mb: 4,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${alpha(
                theme.palette.primary.main,
                0.1
              )} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Visibility
                      sx={{ fontSize: 32, color: theme.palette.primary.main }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                      Your Watched Movies
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {watched.length > 0
                        ? `You have watched ${watched.length} movie${watched.length === 1 ? "" : "s"}`
                        : "You haven't marked any movies as watched yet."}
                    </Typography>
                  </Box>
                </Box>

                <Stack direction="row" spacing={1}>
                  <Button
                    variant="outlined"
                    onClick={handleRefresh}
                    disabled={refreshing}
                    startIcon={
                      refreshing ? <CircularProgress size={16} /> : <Refresh />
                    }
                    sx={{ borderRadius: 2 }}
                  >
                    {refreshing ? "Refreshing..." : "Refresh"}
                  </Button>
                  {watched.length === 0 && (
                    <Button
                      variant="contained"
                      onClick={handleBrowseMovies}
                      startIcon={<Search />}
                      sx={{ borderRadius: 2 }}
                    >
                      Browse Movies
                    </Button>
                  )}
                </Stack>
              </Box>
            </Box>
          </Paper>

          {/* Movie Grid */}
          {watched.length > 0 ? (
            <Fade in timeout={1000}>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 3,
                  justifyContent: { xs: "center", sm: "flex-start" },
                }}
              >
                {watched.map((movie, index) => (
                  <Fade in timeout={800 + index * 100} key={movie.id}>
                    <Box>
                      <MovieCard
                        id={movie.id}
                        title={movie.title}
                        posterPath={movie.poster_path || movie.posterPath || movie.poster || null}
                      />
                    </Box>
                  </Fade>
                ))}
              </Box>
            </Fade>
          ) : (
            <Fade in timeout={1000}>
              <Paper
                elevation={1}
                sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 3,
                  bgcolor: alpha(theme.palette.grey[500], 0.05),
                }}
              >
                <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: "50%",
                      bgcolor: alpha(theme.palette.grey[500], 0.1),
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <VisibilityOff
                      sx={{ fontSize: 48, color: "text.secondary" }}
                    />
                  </Box>
                </Box>

                <Typography
                  variant="h5"
                  fontWeight={600}
                  gutterBottom
                  color="text.primary"
                >
                  No Watched Movies Yet
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 4, maxWidth: 400, mx: "auto" }}
                >
                  Start exploring and mark movies as watched to see them here.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  justifyContent="center"
                >
                                    <Button
                    variant="contained"
                    size="large"
                    onClick={handleBrowseMovies}
                    startIcon={<MovieIcon />}
                    sx={{
                      borderRadius: 2,
                      px: 4,
                      py: 1.5,
                    }}
                  >
                    Discover Movies
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={handleRefresh}
                    startIcon={<Refresh />}
                    sx={{
                      borderRadius: 2,
                      px: 4,
                      py: 1.5,
                    }}
                  >
                    Refresh List
                  </Button>
                </Stack>
              </Paper>
            </Fade>
          )}
        </Box>
      </Fade>
    </Container>
  );
};

export default WatchedPage;