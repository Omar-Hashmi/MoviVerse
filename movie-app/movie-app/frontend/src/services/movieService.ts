import { authApi } from "./api";
import { AxiosError } from "axios";

// Helper to handle and log API errors
const handleApiError = (error: unknown, action: string) => {
  if (error instanceof AxiosError) {
    console.error(
      `Failed to ${action}:`,
      error.response?.status,
      error.response?.data || error.message
    );
  } else {
    console.error(`Failed to ${action}:`, error);
  }
  throw error;
};

// Add to favorites
export async function addToFavorites(movieId: string | number) {
  if (!movieId) throw new Error("Invalid movie ID provided to addToFavorites");
  try {
    const response = await authApi.post("/user/favorites", { movieId });
    return response.data.data; // returns updated favorites list
  } catch (error) {
    handleApiError(error, "add to favorites");
  }
}

// Remove from favorites
export async function removeFromFavorites(movieId: string | number) {
  if (!movieId) throw new Error("Invalid movie ID provided to removeFromFavorites");
  try {
    const response = await authApi.delete(`/user/favorites/${movieId}`);
    return response.data.data; // returns updated favorites list
  } catch (error) {
    handleApiError(error, "remove from favorites");
  }
}

// Get favorites
export async function getFavorites() {
  try {
    // Add timestamp to prevent caching
    const response = await authApi.get(`/user/favorites?_t=${Date.now()}`);
    return response.data.data; // returns favorites list
  } catch (error) {
    handleApiError(error, "get favorites");
  }
}

// Watched equivalents
export async function addToWatched(movieId: string | number) {
  if (!movieId) throw new Error("Invalid movie ID provided to addToWatched");
  try {
    const response = await authApi.post("/user/watched", { movieId });
    return response.data.data;
  } catch (error) {
    handleApiError(error, "add to watched");
  }
}

export async function removeFromWatched(movieId: string | number) {
  if (!movieId) throw new Error("Invalid movie ID provided to removeFromWatched");
  try {
    const response = await authApi.delete(`/user/watched/${movieId}`);
    return response.data.data;
  } catch (error) {
    handleApiError(error, "remove from watched");
  }
}

export async function getWatched() {
  try {
    // Add timestamp to prevent caching
    const response = await authApi.get(`/user/watched?_t=${Date.now()}`);
    return response.data.data;
  } catch (error) {
    handleApiError(error, "get watched");
  }
}