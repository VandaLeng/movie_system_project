"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import BookingModal from "../components/BookingModal"

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [showBooking, setShowBooking] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/movies/${id}`)
        const data = await response.json()
        setMovie(data)
      } catch (error) {
        console.error("Error fetching movie:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchMovie()
  }, [id])

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        </div>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="flex h-screen bg-gray-900 text-white">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Movie not found</h1>
            <button onClick={() => navigate("/")} className="mt-4 px-4 py-2 bg-red-600 rounded hover:bg-red-700">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="w-full h-96 bg-cover bg-center relative" style={{ backgroundImage: `url(${movie.poster})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>

        <div className="p-8 -mt-32 relative z-10">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-400 mb-6">{movie.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div>
              <p className="text-gray-400">Genre</p>
              <p className="font-semibold">{movie.genre}</p>
            </div>
            <div>
              <p className="text-gray-400">Duration</p>
              <p className="font-semibold">{movie.duration} minutes</p>
            </div>
            <div>
              <p className="text-gray-400">Rating</p>
              <p className="font-semibold flex items-center gap-1">
                <span className="text-yellow-500">★</span> {movie.rating}/10
              </p>
            </div>
            <div>
              <p className="text-gray-400">Release Date</p>
              <p className="font-semibold">{movie.release_date}</p>
            </div>
          </div>

          <button
            onClick={() => setShowBooking(true)}
            className="px-8 py-3 bg-red-600 font-semibold rounded hover:bg-red-700 transition"
          >
            Book Tickets
          </button>

          {showBooking && <BookingModal movie={movie} onClose={() => setShowBooking(false)} />}
        </div>
      </div>
    </div>
  )
}
