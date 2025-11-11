"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Menu, X, BarChart3, Users, Bookmark, MessageSquare, Film, LogOut } from "lucide-react"

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userRole")
    navigate("/login")
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-red-600 rounded hover:bg-red-700"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`${isOpen ? "block" : "hidden"} lg:block w-64 bg-gray-800 border-r border-gray-700 fixed lg:relative h-screen overflow-y-auto z-40`}
      >
        <div className="p-6 flex flex-col h-full">
          <h1 className="text-2xl font-bold text-red-600 mb-8">Admin Panel</h1>

          <nav className="flex-1 space-y-2">
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
            >
              <BarChart3 size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/admin/users" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition">
              <Users size={20} />
              <span>Users</span>
            </Link>
            <Link
              to="/admin/bookings"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
            >
              <Bookmark size={20} />
              <span>Bookings</span>
            </Link>
            <Link
              to="/admin/reviews"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
            >
              <MessageSquare size={20} />
              <span>Reviews</span>
            </Link>
            <Link to="/admin/movies" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition">
              <Film size={20} />
              <span>Movies</span>
            </Link>
          </nav>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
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
