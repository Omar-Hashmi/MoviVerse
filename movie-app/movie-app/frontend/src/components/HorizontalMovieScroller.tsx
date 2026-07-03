import { useEffect, useRef, useState } from "react";
import { Box, Typography, Skeleton, IconButton } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import MovieCard from "./MovieCard";
import { movieApi } from "../services/api";

type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
};

type Props = {
    title: string;
    endpoint: string;
};

const HorizontalMovieScroller = ({ title, endpoint }: Props) => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchMovies = async () => {
        if (!hasMore || loading) return;

        setLoading(true);
        try {
            const path = endpoint;
            const res = await movieApi.get(`${path}?page=${page}`);
            const data = res.data?.data || res.data;

            if (!data || !Array.isArray(data.results)) {
                console.warn(`No results returned from ${endpoint} on page ${page}`);
                setHasMore(false);
                return;
            }

            setMovies((prev) => [...prev, ...data.results]);
            setHasMore(data.results.length > 0);
            setPage((prev) => prev + 1);
        } catch (err) {
            if (err instanceof AxiosError && (err.response?.status === 401 || err.response?.status === 403)) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }
            if (err instanceof Error) {
                console.error(`❌ Error fetching movies from ${endpoint}:`, err.message);
            } else {
                console.error(`❌ An unknown error occurred while fetching from ${endpoint}:`, err);
            }
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };

    const handleScroll = () => {
        const el = scrollRef.current;
        if (!el || loading || !hasMore) return;
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
            fetchMovies();
        }
    };

    const handleArrowScroll = (direction: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        // Dynamic scroll adjustment based on screen size
        const cardWidth = window.innerWidth < 600 ? 130 : 160;
        const scrollAmount = cardWidth * 3;
        el.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    };

    useEffect(() => {
        fetchMovies();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Box sx={{ mb: { xs: 3, md: 5 }, position: "relative" }}>
            {/* Responsive Section Title */}
            <Typography
                variant="h5"
                gutterBottom
                sx={{
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    fontWeight: "bold",
                    px: { xs: 2, md: 0 } // Gives breathing room on mobile viewports
                }}
            >
                {title}
            </Typography>

            {/* Responsive Left Arrow: Only display on desktop / medium screens up */}
            <IconButton
                onClick={() => handleArrowScroll("left")}
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: 8,
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.5)",
                    color: "white",
                    backdropFilter: "blur(5px)",
                    zIndex: 2,
                    display: { xs: "none", md: "inline-flex" },
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" }
                }}
            >
                <ArrowBackIosIcon fontSize="small" />
            </IconButton>

            {/* Responsive Right Arrow: Only display on desktop / medium screens up */}
            <IconButton
                onClick={() => handleArrowScroll("right")}
                sx={{
                    position: "absolute",
                    top: "50%",
                    right: 8,
                    transform: "translateY(-50%)",
                    bgcolor: "rgba(0,0,0,0.5)",
                    color: "white",
                    backdropFilter: "blur(5px)",
                    zIndex: 2,
                    display: { xs: "none", md: "inline-flex" },
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" }
                }}
            >
                <ArrowForwardIosIcon fontSize="small" />
            </IconButton>

            {/* Responsive Scrolling Row Container */}
            <Box
                ref={scrollRef}
                onScroll={handleScroll}
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    gap: { xs: 1.5, sm: 2 }, // Tighter gap on smaller viewports
                    px: { xs: 2, md: 0 },   // Matches title alignment on mobile
                    pb: 1,
                    scrollBehavior: "smooth",
                    /* Hide ugly browser scrollbars on mobile touch screens, keep them thin on desktop */
                    "&::-webkit-scrollbar": { height: { xs: 0, sm: 6 } },
                    "&::-webkit-scrollbar-thumb": { bgcolor: "grey.700", borderRadius: 2 },
                }}
            >
                {movies.map((movie) => (
                    <MovieCard key={movie.id} id={movie.id} title={movie.title} posterPath={movie.poster_path} />
                ))}

                {loading &&
                    Array.from({ length: 4 }).map((_, idx) => (
                        <Box key={idx} sx={{ width: { xs: 120, sm: 150 }, flexShrink: 0 }}>
                            <Skeleton variant="rectangular" width="100%" height={window.innerWidth < 600 ? 180 : 225} />
                            <Skeleton width="80%" sx={{ mt: 1 }} />
                        </Box>
                    ))}
            </Box>
        </Box>
    );
};

export default HorizontalMovieScroller;