"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminSidebar from "../../components/AdminSidebar"
import { Trash2, Edit2, Plus } from "lucide-react"

export default function MoviesManagement() {
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    genre: "",
    duration: "",
    rating: "",
    release_date: "",
    poster: "",
  })

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const token = localStorage.getItem("token")

    if (!token || userRole !== "admin") {
      navigate("/login")
    }

    const fetchMovies = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/movies`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setMovies(data)
      } catch (error) {
        console.error("Error fetching movies:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [navigate])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/movies`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      const newMovie = await response.json()
      setMovies([...movies, newMovie])
      setFormData({
        title: "",
        description: "",
        genre: "",
        duration: "",
        rating: "",
        release_date: "",
        poster: "",
      })
      setShowForm(false)
    } catch (error) {
      console.error("Error adding movie:", error)
    }
  }

  const handleDelete = async (movieId) => {
    if (!window.confirm("Are you sure?")) return

    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/admin/movies/${movieId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setMovies(movies.filter((m) => m.id !== movieId))
    } catch (error) {
      console.error("Error deleting movie:", error)
    }
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Movies Management</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 rounded hover:bg-red-700"
            >
              <Plus size={20} />
              Add Movie
            </button>
          </div>

          {showForm && (
            <div className="bg-gray-800 p-6 rounded mb-8">
              <h2 className="text-xl font-bold mb-4">Add New Movie</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="title"
                  placeholder="Title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  required
                />
                <input
                  type="text"
                  name="genre"
                  placeholder="Genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  required
                />
                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white col-span-2"
                  required
                />
                <input
                  type="number"
                  name="duration"
                  placeholder="Duration (minutes)"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  required
                />
                <input
                  type="number"
                  name="rating"
                  placeholder="Rating (0-10)"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  step="0.1"
                  required
                />
                <input
                  type="date"
                  name="release_date"
                  value={formData.release_date}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  required
                />
                <input
                  type="url"
                  name="poster"
                  placeholder="Poster URL"
                  value={formData.poster}
                  onChange={handleInputChange}
                  className="bg-gray-700 px-4 py-2 rounded text-white"
                  required
                />
                <div className="col-span-2 flex gap-2">
                  <button type="submit" className="flex-1 px-4 py-2 bg-green-600 rounded hover:bg-green-700">
                    Save Movie
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-4 py-2 bg-gray-700 rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <div key={movie.id} className="bg-gray-800 rounded overflow-hidden hover:shadow-lg">
                  <img
                    src={movie.poster || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold truncate mb-1">{movie.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{movie.genre}</p>
                    <div className="flex gap-2">
                      <button className="flex-1 p-2 bg-blue-600 rounded hover:bg-blue-700 flex items-center justify-center gap-1">
                        <Edit2 size={16} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(movie.id)}
                        className="flex-1 p-2 bg-red-600 rounded hover:bg-red-700 flex items-center justify-center gap-1"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
