"use client"

import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import HeroSection from "../components/HeroSection"
import MovieRow from "../components/MovieRow"

export default function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch movies from your Laravel API
    const fetchMovies = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/movies`)
        const data = await response.json()
        setMovies(data)
      } catch (error) {
        console.error("Error fetching movies:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [])

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <HeroSection />
        {loading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : (
          <div className="p-6 space-y-8">
            <MovieRow title="Trending Now" movies={movies.slice(0, 5)} />
            <MovieRow title="Popular" movies={movies.slice(5, 10)} />
            <MovieRow title="New Releases" movies={movies.slice(10, 15)} />
          </div>
        )}
      </div>
    </div>
  )
}
