import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'

// Sample data (backend aane tak)
const rooms = [
  { id: 1, name: 'Single Room', rent: 4000, distance: 0.5, contact: 'Owner 1 (sample)' },
  { id: 2, name: 'Double Sharing Room', rent: 3000, distance: 1.2, contact: 'Owner 2 (sample)' },
  { id: 3, name: '1 BHK Flat', rent: 7500, distance: 2.0, contact: 'Owner 3 (sample)' },
]

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">RoomNear</Link>
      <div>
        <Link to="/">Home</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer>
      <Link to="/about">About</Link> | <Link to="/about">Contact</Link> | RoomNear
    </footer>
  )
}

function RoomCard({ room }) {
  return (
    <Link to={`/rooms/${room.id}`} className="card">
      <div className="photo">Room photo</div>
      <h3>{room.name}</h3>
      <p>Rent: ₹{room.rent}/month</p>
      <p>Distance: {room.distance} km</p>
    </Link>
  )
}

function Home() {
  const [text, setText] = useState('')
  const list = rooms.filter((r) => r.name.toLowerCase().includes(text.toLowerCase()))

  return (
    <>
      <h1>Find rooms near your college</h1>
      <input placeholder="Search room" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="grid">
        {list.map((r) => <RoomCard key={r.id} room={r} />)}
      </div>
      {list.length === 0 && <p>No rooms found.</p>}
    </>
  )
}

function AISearch() {
  const [query, setQuery] = useState('')

  return (
    <>
      <h1>AI Room Search</h1>
      <input placeholder="Hindi ya English mein likho..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>AI search abhi connect nahi hai. Ye sample results hain:</p>
      <div className="grid">
        {rooms.slice(0, 2).map((r) => <RoomCard key={r.id} room={r} />)}
      </div>
    </>
  )
}

function RoomDetails() {
  const { id } = useParams()
  const room = rooms.find((r) => r.id === Number(id))
  if (!room) return <p>Room not found.</p>

  return (
    <div className="box">
      <div className="photo big">Room photo</div>
      <h2>{room.name}</h2>
      <p>Rent: ₹{room.rent}/month</p>
      <p>Distance: {room.distance} km</p>
      <p>Owner contact: {room.contact}</p>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="box">
      <h2>My Dashboard</h2>
      <h3>Recent search</h3>
      <p>No recent searches.</p>
      <h3>Saved rooms</h3>
      <p>No saved rooms.</p>
      <p><Link to="/login">Login / Sign up</Link></p>
      <p><Link to="/settings">Settings</Link></p>
    </div>
  )
}

function Login() {
  return (
    <form className="box" onSubmit={(e) => e.preventDefault()}>
      <h2>Login / Sign up</h2>
      <input type="email" placeholder="Email" required />
      <input type="password" placeholder="Password" required />
      <button type="submit">Login</button>
      <p>New user? Sign up</p>
    </form>
  )
}

function Settings() {
  return (
    <form className="box" onSubmit={(e) => e.preventDefault()}>
      <h2>Settings</h2>
      <input placeholder="Name" />
      <input placeholder="College name" />
      <input type="number" min="0" step="0.1" placeholder="Preferred distance (km)" />
      <button type="submit">Save</button>
    </form>
  )
}

function About() {
  return (
    <div className="box">
      <h2>About RoomNear</h2>
      <p>RoomNear helps new college students find rooms for rent near their college.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AISearch />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
