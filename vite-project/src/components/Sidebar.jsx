"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Home, Tv, Film, Search, LogOut, Menu, X, Play, Bookmark, Heart } from "lucide-react"

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userRole")
    navigate("/login")
  }

  const navItems = [
    { icon: Search, label: "Search", path: "/search" },
    { icon: Home, label: "Home", path: "/" },
    { icon: Tv, label: "TV Shows", path: "/category/tv" },
    { icon: Film, label: "Movies", path: "/category/movies" },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-black rounded-lg hover:bg-gray-900 shadow-lg border border-gray-800"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div
        className={`${
          isOpen ? "block" : "hidden"
        } lg:block w-20 bg-black border-r border-gray-900 fixed lg:relative h-screen overflow-y-auto z-40`}
      >
        <div className="py-6 flex flex-col items-center h-full">
          {/* Logo */}
          <div className="mb-12">
            <img src="/logo_movie.png" alt="Logo" className="w-12 h-12 object-contain opacity-90 hover:opacity-100 transition-all duration-200" />
          </div>


          {/* Navigation Menu - Centered Icons */}
          <nav className="flex-1 flex flex-col items-center space-y-6">
            {navItems.map(({ icon: Icon, label, path }) => (
              <Link
                key={path}
                to={path}
                className="flex items-center justify-center w-12 h-12 text-gray-400 hover:text-white hover:bg-gray-900 rounded-lg transition duration-200 group relative"
                title={label}
              >
                <Icon size={24} className="transition" />
              </Link>
            ))}
          </nav>

          {/* Watchlist & Favorites Section */}
          <div className="flex flex-col items-center space-y-6 mb-6">
            <Link
              to="/watchlist"
              className="flex items-center justify-center w-12 h-12 text-gray-400 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition duration-200"
              title="Watchlist"
            >
              <Bookmark size={24} />
            </Link>
            <Link
              to="/favorites"
              className="flex items-center justify-center w-12 h-12 text-gray-400 hover:text-red-500 hover:bg-gray-900 rounded-lg transition duration-200"
              title="Favorites"
            >
              <Heart size={24} />
            </Link>
          </div>
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-12 h-12 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-200 shadow-lg"
            title="Logout"
          >
            <LogOut size={24} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30" onClick={() => setIsOpen(false)}></div>
      )}
    </>
  )
}
