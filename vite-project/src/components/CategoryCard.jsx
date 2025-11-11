import { Link } from "react-router-dom"

export default function CategoryCard({ category, image }) {
  return (
    <Link to={`/category/${category}`}>
      <div className="relative h-40 rounded overflow-hidden group cursor-pointer">
        <img
          src={image || "/placeholder.svg"}
          alt={category}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-2xl font-bold">{category}</h3>
        </div>
      </div>
    </Link>
  )
}
