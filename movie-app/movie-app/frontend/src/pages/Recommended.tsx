import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Pagination,
  Skeleton,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import MovieCard from "../components/MovieCard";
import { movieApi } from "../services/api";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
};

const Recommended = () => {
  const { id } = useParams<{ id: string }>();
  const movieId = id ? parseInt(id) : null;

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchMovies = async (movieId: number, pageNum: number) => {
    setLoading(true);
    try {
      const res = await movieApi.get(`/recommendations/${movieId}?page=${pageNum}`);
      const data = res.data.data || res.data;
      setMovies(data.results);
      setTotalPages(data.total_pages);
    } catch (err) {
      console.error("❌ Failed to fetch recommendations:", err);
      if (err instanceof AxiosError && (err.response?.status === 401 || err.response?.status === 403)) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (movieId) fetchMovies(movieId, page);
  }, [movieId, page]);

  const handlePageChange = (_: any, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const skeletonArray = Array.from({ length: 10 });

  if (!movieId) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5" color="error">
          Invalid movie ID.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Recommended
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2,
        }}
      >
        {loading
          ? skeletonArray.map((_, idx) => (
              <Box
                key={idx}
                sx={{
                  width: { xs: "45%", sm: "30%", md: "18%" },
                  minWidth: 180,
                }}
              >
                <Skeleton
                  variant="rectangular"
                  height={290}
                  sx={{ borderRadius: 2 }}
                />
                <Skeleton variant="text" width="80%" sx={{ mt: 1 }} />
              </Box>
            ))
          : movies.map((movie) => (
              <Box
                key={movie.id}
                sx={{
                  width: { xs: "45%", sm: "30%", md: "18%" },
                }}
              >
                <MovieCard
                  id={movie.id}
                  title={movie.title}
                  posterPath={movie.poster_path}
                />
              </Box>
            ))}
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            variant="outlined"
            shape="rounded"
            siblingCount={1}
            boundaryCount={1}
          />
        </Box>
      )}
    </Container>
  );
};

export default Recommended;
