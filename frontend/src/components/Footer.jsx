import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t bg-white p-4 text-center text-sm text-gray-600">
      <div className="mb-2 flex justify-center gap-4">
        <Link to="/about">About</Link>
        <Link to="/about">Contact</Link>
      </div>
      <div className="mb-2 flex justify-center gap-4 text-lg">
        <span role="img" aria-label="Email">✉️</span>
        <span role="img" aria-label="Website">🌐</span>
        <span role="img" aria-label="Chat">💬</span>
      </div>
      <p>© RoomNear</p>
    </footer>
  )
}
