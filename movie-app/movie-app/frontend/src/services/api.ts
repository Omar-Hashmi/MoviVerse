import axios from "axios";

// 1. FIXED: Cast import.meta as 'any' to bypass the strict TypeScript environment compiler error
const BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Auth API instance (For login, signup, and profile management)
export const authApi = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Movie API instance (For browsing catalogs, trends, and specific media metadata)
export const movieApi = axios.create({
    baseURL: `${BASE_URL}/movies`,
});

// =========================================================================
// REQUEST INTERCEPTOR: Attaches JWT Authorization Header
// =========================================================================
const attachToken = (config: any) => {
    const token = localStorage.getItem("token");
    // Defensive check to avoid setting stringified "null" values
    if (token && token !== "undefined" && token !== "null") {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
};

// Bind request interceptors to both network clients
authApi.interceptors.request.use(attachToken, (error) => Promise.reject(error));
movieApi.interceptors.request.use(attachToken, (error) => Promise.reject(error));

// =========================================================================
// RESPONSE INTERCEPTOR: Global Session Expiration Handler (401 Unauthorized)
// =========================================================================
const handleAuthError = (error: any) => {
    // If the server rejects the request with a 401, the JWT is either missing, corrupted, or expired
    if (error.response && error.response.status === 401) {
        // Prevent infinite page redirect loops if the user is already looking at the login card
        if (window.location.pathname !== "/login") {
            console.error("Session expired or token is invalid. Redirecting to login.");
            localStorage.removeItem("token");
            // Force a clean app refresh to flush local state trees
            window.location.href = "/login";
        }
    }
    return Promise.reject(error);
};

// FIXED: Interceptors are now linked to BOTH instances.
// If a token expires while browsing movies, the application will boot the user back to safety immediately!
authApi.interceptors.response.use((response) => response, handleAuthError);
movieApi.interceptors.response.use((response) => response, handleAuthError);