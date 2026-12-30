import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-6 py-4">
      <Link to="/" className="text-xl font-bold text-blue-600">RoomNear</Link>
      <div className="flex flex-wrap gap-4 text-gray-700">
        <Link to="/">Home</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/about">About</Link>
      </div>
      <Link to="/profile" aria-label="Profile" className="text-2xl">👤</Link>
    </nav>
  )
}
