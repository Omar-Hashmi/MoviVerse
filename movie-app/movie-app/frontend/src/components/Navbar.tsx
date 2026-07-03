import {
  AppBar,
  Toolbar,
  InputBase,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Fade,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import MenuIcon from "@mui/icons-material/Menu"; // ◀ Added
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

const GlassAppBar = styled(AppBar)(() => ({
  backgroundColor: "rgba(25, 25, 25, 0.6)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  backgroundColor: theme.palette.background.paper,
  borderRadius: 999,
  padding: "6px 12px",
  maxWidth: 400,
  width: "100%",
}));

const SearchInput = styled(InputBase)(({ theme }) => ({
  marginLeft: theme.spacing(1),
  flex: 1,
  color: theme.palette.text.primary,
}));

const genres = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Thriller",
];

// 1. Explicitly declare incoming properties for TypeScript compiler
type NavbarProps = {
  onToggleSidebar: () => void;
};

// 2. Accept the destructured onToggleSidebar function prop
const Navbar = ({ onToggleSidebar }: NavbarProps) => {
  const [query, setQuery] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const filterOpen = Boolean(filterAnchorEl);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setQuery("");
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleGenreSelect = (genre: string) => {
    navigate(`/search?q=${encodeURIComponent(genre)}`);
    handleFilterClose();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    handleClose();
    navigate("/login");
  };

  return (
      <GlassAppBar position="sticky" color="transparent" elevation={0}>
        <Toolbar
            sx={{
              justifyContent: "space-between",
              gap: { xs: 1, sm: 2 },
              px: { xs: 1.5, sm: 3 },
            }}
        >
          {/* 3. Left Side: Interactive Hamburger button on mobile, clean spacing framework footprint on desktop */}
          <Box sx={{ width: 48, display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
            <IconButton
                color="inherit"
                aria-label="open drawer"
                onClick={onToggleSidebar}
                sx={{ display: { md: "none" }, color: "white", p: 0 }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Search Bar Container */}
          <Box
              component="form"
              onSubmit={handleSearch}
              sx={{ flexGrow: 1, display: "flex", justifyContent: "center", alignItems: "center" }}
          >
            <SearchContainer sx={{ py: { xs: 0.5, sm: 0.75 } }}>
              <SearchIcon fontSize="small" />
              <SearchInput
                  placeholder="Search movies..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  sx={{ fontSize: { xs: "0.875rem", sm: "1rem" } }}
              />
            </SearchContainer>

            <IconButton onClick={handleFilterClick} sx={{ ml: { xs: 0.5, sm: 1 }, color: "white" }}>
              <FilterListIcon fontSize={window.innerWidth < 600 ? "small" : "medium"} />
            </IconButton>

            <Menu
                anchorEl={filterAnchorEl}
                open={filterOpen}
                onClose={handleFilterClose}
                TransitionComponent={Fade}
                slotProps={{
                  paper: {
                    sx: { maxHeight: 300 },
                  },
                }}
            >
              {genres.map((genre) => (
                  <MenuItem key={genre} onClick={() => handleGenreSelect(genre)}>
                    {genre}
                  </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Avatar with dropdown */}
          <Box>
            <IconButton onClick={handleClick} sx={{ p: { xs: 0.5, sm: 1 } }}>
              <Avatar sx={{ width: { xs: 28, sm: 32 }, height: { xs: 28, sm: 32 } }} />
            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                TransitionComponent={Fade}
                transitionDuration={200}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                slotProps={{
                  paper: {
                    sx: {
                      borderRadius: 2,
                      mt: 1,
                      minWidth: 160,
                      animation: "fadeIn 0.2s ease-in-out",
                    },
                  },
                }}
            >
              <MenuItem
                  onClick={() => {
                    navigate("/profile");
                    handleClose();
                  }}
              >
                Profile
              </MenuItem>
              <MenuItem
                  onClick={() => {
                    navigate("/favorites");
                    handleClose();
                  }}
              >
                Favorites
              </MenuItem>
              {isLoggedIn ? (
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
              ) : (
                  <MenuItem component={Link} to="/login" onClick={handleClose}>
                    Login
                  </MenuItem>
              )}
            </Menu>
          </Box>
        </Toolbar>
      </GlassAppBar>
  );
};

export default Navbar;