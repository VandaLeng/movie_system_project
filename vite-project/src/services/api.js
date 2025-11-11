const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const getToken = () => {
    if (typeof window !== "undefined") {
        return localStorage.getItem("token");
    }
    return null;
};

const apiRequest = async(endpoint, options = {}) => {
    const token = getToken();
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `API error: ${response.status}`);
    }

    return response.json();
};

// Auth endpoints
export const registerUser = async(fullName, email, password) => {
    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name: fullName, email, password }),
    });
};

export const loginUser = async(email, password) => {
    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, role: "user" }),
    });
};

export const loginAdmin = async(email, password) => {
    return apiRequest("/auth/login-admin", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });
};

// Movie endpoints
export const getMovies = async() => {
    return apiRequest("/movies");
};

export const getMovieById = async(id) => {
    return apiRequest(`/movies/${id}`);
};

export const getMoviesByCategory = async(category) => {
    return apiRequest(`/movies/category/${category}`);
};

// Watchlist endpoints
export const getWatchlist = async() => {
    return apiRequest("/watchlist");
};

export const addToWatchlist = async(movieId) => {
    return apiRequest("/watchlist", {
        method: "POST",
        body: JSON.stringify({ movie_id: movieId }),
    });
};

export const removeFromWatchlist = async(movieId) => {
    return apiRequest(`/watchlist/${movieId}`, {
        method: "DELETE",
    });
};

// Favorites endpoints
export const getFavorites = async() => {
    return apiRequest("/favorites");
};

export const addToFavorites = async(movieId) => {
    return apiRequest("/favorites", {
        method: "POST",
        body: JSON.stringify({ movie_id: movieId }),
    });
};

export const removeFromFavorites = async(movieId) => {
    return apiRequest(`/favorites/${movieId}`, {
        method: "DELETE",
    });
};

// Reviews endpoints
export const getMovieReviews = async(movieId) => {
    return apiRequest(`/movies/${movieId}/reviews`);
};

export const addReview = async(movieId, rating, comment) => {
    return apiRequest(`/movies/${movieId}/reviews`, {
        method: "POST",
        body: JSON.stringify({ rating, comment }),
    });
};

// Booking endpoint
export const addBooking = async(movieId, seats, showtime) => {
    return apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify({ movie_id: movieId, seats, showtime }),
    });
};