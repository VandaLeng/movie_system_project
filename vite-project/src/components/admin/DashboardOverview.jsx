import { Users, Bookmark, MessageSquare, Film } from "lucide-react"

export default function DashboardOverview({ stats }) {
  const cards = [
    { icon: Users, label: "Total Users", value: stats.totalUsers, color: "bg-blue-600" },
    { icon: Bookmark, label: "Total Bookings", value: stats.totalBookings, color: "bg-green-600" },
    { icon: MessageSquare, label: "Total Reviews", value: stats.totalReviews, color: "bg-purple-600" },
    { icon: Film, label: "Total Movies", value: stats.totalMovies, color: "bg-red-600" },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div key={index} className={`${card.color} rounded-lg p-6 text-white`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{card.label}</p>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <Icon size={40} className="opacity-50" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
