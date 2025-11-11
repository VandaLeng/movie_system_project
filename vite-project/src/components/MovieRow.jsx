import MovieCard from "./MovieCard"

export default function MovieRow({ title, movies }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-black text-white mb-6 ml-2">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}
