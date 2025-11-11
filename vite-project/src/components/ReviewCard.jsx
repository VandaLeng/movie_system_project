export default function ReviewCard({ review }) {
  return (
    <div className="bg-gray-800 p-4 rounded">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-semibold">{review.user?.name}</h4>
          <p className="text-sm text-gray-400">{new Date(review.created_at).toLocaleDateString()}</p>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span>{review.rating}/10</span>
        </div>
      </div>
      <p className="text-gray-300">{review.comment}</p>
    </div>
  )
}
