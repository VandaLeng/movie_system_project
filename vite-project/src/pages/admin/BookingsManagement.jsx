"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminSidebar from "../../components/AdminSidebar"
import { Trash2, CheckCircle } from "lucide-react"

export default function BookingsManagement() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const token = localStorage.getItem("token")

    if (!token || userRole !== "admin") {
      navigate("/login")
    }

    const fetchBookings = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setBookings(data)
      } catch (error) {
        console.error("Error fetching bookings:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [navigate])

  const handleConfirm = async (bookingId) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/admin/bookings/${bookingId}/confirm`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      })
      setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status: "confirmed" } : b)))
    } catch (error) {
      console.error("Error confirming booking:", error)
    }
  }

  const handleDelete = async (bookingId) => {
    if (!window.confirm("Are you sure?")) return

    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/admin/bookings/${bookingId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setBookings(bookings.filter((b) => b.id !== bookingId))
    } catch (error) {
      console.error("Error deleting booking:", error)
    }
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8">Bookings Management</h1>

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto bg-gray-800 rounded">
              <table className="w-full">
                <thead className="border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Booking ID</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">User</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Movie</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Seats</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-700 hover:bg-gray-700">
                      <td className="px-6 py-3">#{booking.id}</td>
                      <td className="px-6 py-3">{booking.user?.name}</td>
                      <td className="px-6 py-3">{booking.movie?.title}</td>
                      <td className="px-6 py-3">{booking.seats}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-3 py-1 rounded text-sm ${
                            booking.status === "confirmed"
                              ? "bg-green-900 text-green-300"
                              : "bg-yellow-900 text-yellow-300"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex gap-2">
                          {booking.status !== "confirmed" && (
                            <button
                              onClick={() => handleConfirm(booking.id)}
                              className="p-2 hover:bg-green-900 rounded text-green-500"
                            >
                              <CheckCircle size={18} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(booking.id)}
                            className="p-2 hover:bg-red-900 rounded text-red-500"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
