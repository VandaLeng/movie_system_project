import { Routes, Route, Navigate } from "react-router-dom"

// User Pages
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MovieDetail from "./pages/MovieDetail"
import Watchlist from "./pages/Watchlist"
import Favorites from "./pages/Favorites"
import CategoryPage from "./pages/CategoryPage"

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard"
import UsersManagement from "./pages/admin/UsersManagement"
import BookingsManagement from "./pages/admin/BookingsManagement"
import ReviewsManagement from "./pages/admin/ReviewsManagement"
import MoviesManagement from "./pages/admin/MoviesManagement"

export default function App() {
  return (
    <Routes>
      {/* User Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
      <Route path="/watchlist" element={<Watchlist />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/category/:category" element={<CategoryPage />} />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<UsersManagement />} />
      <Route path="/admin/bookings" element={<BookingsManagement />} />
      <Route path="/admin/reviews" element={<ReviewsManagement />} />
      <Route path="/admin/movies" element={<MoviesManagement />} />

      {/* Redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
