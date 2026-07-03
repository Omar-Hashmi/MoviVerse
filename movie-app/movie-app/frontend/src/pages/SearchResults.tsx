import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { movieApi } from "../services/api";
import MovieCard from "../components/MovieCard";

import {
  Box,
  Container,
  Typography,
  Pagination,
  Skeleton,
  Stack,
  Alert,
  Button,
} from "@mui/material";

import { AxiosError } from "axios";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  adult?: boolean;
};

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);

  const query = params.get("q") || "";
  const currentPage = Number(params.get("page") || "1");

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await movieApi.get("/search/movie", {
          params: {
            q: query,
            page: currentPage,
            include_adult: false,
          },
        });

        const data = response.data.data ?? response.data;

        const results = Array.isArray(data.results)
            ? data.results.filter((movie: Movie) => !movie.adult)
            : [];

        setMovies(results);

        setTotalPages(
            Math.max(1, Math.ceil((data.total_results || 0) / 20))
        );
      } catch (err) {
        console.error("Search Error:", err);

        if (err instanceof AxiosError) {
          const status = err.response?.status;

          switch (status) {
            case 401:
              localStorage.removeItem("token");
              navigate("/login", { replace: true });
              return;

            case 403:
              setError("Search request was forbidden.");
              break;

            case 404:
              setError("Search service not found.");
              break;

            case 500:
              setError("Internal server error.");
              break;

            default:
              setError(
                  err.response?.data?.message ||
                  "Unable to fetch search results."
              );
          }
        } else {
          setError("Network error. Please try again.");
        }

        setMovies([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [query, currentPage, navigate]);

  const handlePageChange = (
      _: React.ChangeEvent<unknown>,
      value: number
  ) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("page", value.toString());

    navigate(`/search?${searchParams.toString()}`);
  };

  return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Search Results for <strong>{query}</strong>
        </Typography>

        {error && (
            <Alert
                severity="error"
                sx={{ mb: 3 }}
                action={
                  <Button
                      color="inherit"
                      size="small"
                      onClick={() => window.location.reload()}
                  >
                    Retry
                  </Button>
                }
            >
              {error}
            </Alert>
        )}

        {loading ? (
            <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                justifyContent="center"
                useFlexGap
                mt={4}
            >
              {Array.from({ length: 8 }).map((_, index) => (
                  <Skeleton
                      key={index}
                      variant="rectangular"
                      width={160}
                      height={240}
                      animation="wave"
                      sx={{ borderRadius: 2 }}
                  />
              ))}
            </Stack>
        ) : movies.length === 0 ? (
            <Typography align="center" mt={4}>
              No movies found.
            </Typography>
        ) : (
            <>
              <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    justifyContent: "center",
                    mt: 3,
                  }}
              >
                {movies.map((movie) => (
                    <Box key={movie.id} sx={{ width: 160 }}>
                      <MovieCard
                          id={movie.id}
                          title={movie.title}
                          posterPath={movie.poster_path}
                      />
                    </Box>
                ))}
              </Box>

              {totalPages > 1 && (
                  <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: 5,
                      }}
                  >
                    <Pagination
                        page={currentPage}
                        count={totalPages}
                        onChange={handlePageChange}
                        color="primary"
                        showFirstButton
                        showLastButton
                    />
                  </Box>
              )}
            </>
        )}
      </Container>
  );
};

export default SearchResults;