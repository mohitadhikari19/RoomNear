import { Link } from 'react-router-dom'

export default function Card({ title, description, image, actionText, actionLink }) {
  return (
    <div className="rounded-xl border bg-white p-4">
      {image ? (
        <img src={image} alt={title} className="mb-3 h-32 w-full rounded-lg object-cover" />
      ) : (
        <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gray-200 text-gray-500">
          Room photo
        </div>
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mb-2 text-gray-600">{description}</p>
      {actionLink && <Link to={actionLink} className="text-blue-600">{actionText}</Link>}
    </div>
  )
}
