"use client"

import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import MovieCard from "../components/MovieCard"

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    const fetchWatchlist = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/watchlist`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setWatchlist(data)
      } catch (error) {
        console.error("Error fetching watchlist:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchWatchlist()
  }, [])

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-8">
        <h1 className="text-3xl font-bold mb-8">My Watchlist</h1>
        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : watchlist.length === 0 ? (
          <div className="text-center text-gray-400">
            <p>Your watchlist is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {watchlist.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
