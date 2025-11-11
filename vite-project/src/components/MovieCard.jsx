import { Link } from "react-router-dom"
import { Play, Heart } from "lucide-react"

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="relative group cursor-pointer rounded-lg overflow-hidden">
        <img
          src={movie.poster || "/placeholder.svg?height=300&width=200&query=movie-poster"}
          alt={movie.title}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-300 rounded-lg"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 rounded-lg flex items-center justify-center gap-3 backdrop-blur-sm">
          <button className="p-3 bg-red-600 rounded-full hover:bg-red-700 transition transform hover:scale-110 shadow-lg">
            <Play size={24} fill="white" className="text-white" />
          </button>
          <button className="p-3 bg-gray-800/80 rounded-full hover:bg-gray-700 transition transform hover:scale-110 shadow-lg">
            <Heart size={24} />
          </button>
        </div>

        {/* Bottom info gradient */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/40 to-transparent p-4 rounded-lg">
          <h3 className="font-bold text-white truncate text-sm">{movie.title}</h3>
          <p className="text-xs text-gray-400">{movie.genre || "Movie"}</p>
        </div>
      </div>
    </Link>
  )
}
