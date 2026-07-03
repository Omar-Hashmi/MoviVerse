import {
    Card,
    CardMedia,
    Typography,
    CardActionArea,
    Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

type MovieCardProps = {
    id: number;
    title: string;
    posterPath: string | null;
};

const MovieCard = ({ id, title, posterPath }: MovieCardProps) => {
    const navigate = useNavigate();

    const imageUrl = posterPath
        ? `https://image.tmdb.org/t/p/w500${posterPath}`
        : "/no-poster.png";

    return (
        <Card
            sx={{
                // Responsive width: 130px on small mobile, 200px on everything larger
                width: { xs: 130, sm: 200 },
                minWidth: { xs: 130, sm: 200 },
                borderRadius: 2,
                boxShadow: 3,
                bgcolor: "background.paper",
                color: "text.primary",
                position: "relative",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                // Only apply hover scale effects on devices that actually support hovering (desktops)
                "@media (hover: hover)": {
                    "&:hover": {
                        transform: "scale(1.05)",
                        boxShadow: 6,
                    },
                },
            }}
        >
            <CardActionArea onClick={() => navigate(`/movie/${id}`)}>
                <CardMedia
                    component="img"
                    image={imageUrl}
                    alt={title}
                    sx={{
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                        // Responsive height to match the standard poster aspect ratio (~1:1.5)
                        height: { xs: 195, sm: 290 }
                    }}
                />
            </CardActionArea>

            <Box
                sx={{
                    px: { xs: 1, sm: 1.5 },
                    py: { xs: 1, sm: 1.2 },
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Typography
                    variant="body2"
                    noWrap
                    title={title}
                    sx={{
                        maxWidth: "100%",
                        textAlign: "center",
                        // Slightly smaller font on mobile to prevent losing too many words to text truncation (noWrap)
                        fontSize: { xs: "0.75rem", sm: "0.875rem" }
                    }}
                >
                    {title}
                </Typography>
            </Box>
        </Card>
    );
};

export default MovieCard;