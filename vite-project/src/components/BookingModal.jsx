"use client"

import { useState } from "react"
import { X } from "lucide-react"

export default function BookingModal({ movie, onClose }) {
  const [seats, setSeats] = useState(1)
  const [showtime, setShowtime] = useState("")
  const [loading, setLoading] = useState(false)

  const handleBooking = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          movie_id: movie.id,
          seats,
          showtime,
        }),
      })

      if (response.ok) {
        alert("Booking successful!")
        onClose()
      }
    } catch (error) {
      console.error("Booking error:", error)
      alert("Booking failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Book Tickets</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Movie</label>
            <p className="bg-gray-700 px-4 py-2 rounded">{movie.title}</p>
          </div>

          <div>
            <label className="block text-sm mb-2">Number of Seats</label>
            <input
              type="number"
              min="1"
              max="10"
              value={seats}
              onChange={(e) => setSeats(Number.parseInt(e.target.value))}
              className="w-full bg-gray-700 px-4 py-2 rounded text-white"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Showtime</label>
            <input
              type="time"
              value={showtime}
              onChange={(e) => setShowtime(e.target.value)}
              className="w-full bg-gray-700 px-4 py-2 rounded text-white"
            />
          </div>

          <div className="pt-4">
            <button
              onClick={handleBooking}
              disabled={loading}
              className="w-full px-4 py-2 bg-red-600 rounded font-semibold hover:bg-red-700 disabled:bg-gray-700"
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
