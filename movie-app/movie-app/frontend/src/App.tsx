import { ThemeProvider, createTheme, CssBaseline, Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import { useState } from "react"; // ◀ Added

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

// Pages
import Home from "./pages/Home";
import MovieDetailsPage from "./pages/MovieDetails";
import TopRated from "./pages/TopRated";
import SearchResults from "./pages/SearchResults";
import Trending from "./pages/Trending";
import Popular from "./pages/Popular";
import NowPlaying from "./pages/NowPlaying";
import Upcoming from "./pages/Upcoming";
import Recommended from "./pages/Recommended";
import FavoritesPage from "./pages/FavoritesPage";
import WatchedPage from "./pages/WatchedPage";
import ProfilePage from "./pages/ProfilePage";

// Auth pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider } from "./pages/AuthContext";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#121212",
      paper: "#1e1e1e",
    }
  },
});

import { Component, type ReactNode } from "react";
class ErrorBoundary extends Component<
    { children: ReactNode },
    { hasError: boolean; error: any }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(_error: any, _errorInfo: any) {}
  render() {
    if (this.state.hasError) {
      return (
          <Box sx={{ color: "red", p: 4 }}>
            <h2>Something went wrong.</h2>
            <pre>{String(this.state.error)}</pre>
          </Box>
      );
    }
    return this.props.children;
  }
}

function App() {
  // 1. Sidebar toggle state for mobile viewports
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <ErrorBoundary>
          <AuthProvider>
            <Box
                sx={{
                  width: "100vw",
                  height: "100dvh",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
            >
              {/* 2. Pass toggle trigger function to Navbar */}
              <Navbar onToggleSidebar={handleDrawerToggle} />

              <Box
                  sx={{
                    display: "flex",
                    flexGrow: 1,
                    height: "100%",
                    overflow: "hidden",
                  }}
              >
                {/* 3. Pass states directly to Sidebar (removed structural wrapper box) */}
                <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />

                <Box
                    component="main"
                    sx={{
                      flexGrow: 1,
                      height: "100%",
                      overflowY: "auto",
                      overflowX: "hidden",
                      p: { xs: 2, sm: 3 },
                    }}
                >
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movie/:id" element={<MovieDetailsPage />} />
                    <Route path="/top-rated" element={<TopRated />} />
                    <Route path="/search" element={<SearchResults />} />
                    <Route path="/trending" element={<Trending />} />
                    <Route path="/popular" element={<Popular />} />
                    <Route path="/now-playing" element={<NowPlaying />} />
                    <Route path="/upcoming" element={<Upcoming />} />
                    <Route path="/recommendations/:id" element={<Recommended />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/watched" element={<WatchedPage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="*" element={<h2>404 - Page Not Found</h2>} />
                  </Routes>
                </Box>
              </Box>
            </Box>
          </AuthProvider>
        </ErrorBoundary>
      </ThemeProvider>
  );
}

export default App;