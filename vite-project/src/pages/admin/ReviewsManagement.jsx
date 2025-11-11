"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import AdminSidebar from "../../components/AdminSidebar"
import { Trash2, Eye, EyeOff } from "lucide-react"

export default function ReviewsManagement() {
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const token = localStorage.getItem("token")

    if (!token || userRole !== "admin") {
      navigate("/login")
    }

    const fetchReviews = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/reviews`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        setReviews(data)
      } catch (error) {
        console.error("Error fetching reviews:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [navigate])

  const handleToggleVisibility = async (reviewId, currentStatus) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/admin/reviews/${reviewId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ visible: !currentStatus }),
      })
      setReviews(reviews.map((r) => (r.id === reviewId ? { ...r, visible: !currentStatus } : r)))
    } catch (error) {
      console.error("Error updating review:", error)
    }
  }

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure?")) return

    try {
      const token = localStorage.getItem("token")
      await fetch(`${import.meta.env.VITE_API_URL}/admin/reviews/${reviewId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setReviews(reviews.filter((r) => r.id !== reviewId))
    } catch (error) {
      console.error("Error deleting review:", error)
    }
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8">Reviews Management</h1>

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-gray-800 p-4 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{review.user?.name}</h3>
                      <p className="text-sm text-gray-400">{review.movie?.title}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleToggleVisibility(review.id, review.visible)}
                        className={`p-2 rounded ${review.visible ? "text-blue-500 hover:bg-blue-900" : "text-gray-500 hover:bg-gray-700"}`}
                      >
                        {review.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="p-2 hover:bg-red-900 rounded text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-2">{review.comment}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="text-yellow-500">★</span>
                    <span>{review.rating}/10</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
