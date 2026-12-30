import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

// Sample data until the backend is ready
const rooms = [
  { id: 1, name: 'Single Room', rent: 4000, distance: 0.5, contact: 'Owner 1 (sample)' },
  { id: 2, name: 'Double Sharing Room', rent: 3000, distance: 1.2, contact: 'Owner 2 (sample)' },
  { id: 3, name: '1 BHK Flat', rent: 7500, distance: 2.0, contact: 'Owner 3 (sample)' },
]

const input = 'mb-3 w-full rounded-lg border bg-white p-3'
const button = 'w-full rounded-lg bg-blue-600 p-3 text-white'
const box = 'mx-auto max-w-md rounded-xl border bg-white p-6'

function RoomList({ list }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((r) => (
        <Card
          key={r.id}
          title={r.name}
          description={`₹${r.rent}/month · ${r.distance} km`}
          actionText="View details"
          actionLink={`/rooms/${r.id}`}
        />
      ))}
    </div>
  )
}

function Home() {
  const [text, setText] = useState('')
  const list = rooms.filter((r) => r.name.toLowerCase().includes(text.toLowerCase()))

  return (
    <>
      <Hero
        title="Find rooms near your college"
        subtitle="Affordable rooms for new students, within your preferred distance."
        ctaText="Search rooms"
        ctaLink="/rooms"
      />
      <input className={input} placeholder="Search room" value={text} onChange={(e) => setText(e.target.value)} />
      <RoomList list={list} />
      {list.length === 0 && <p>No rooms found.</p>}
    </>
  )
}

function AISearch() {
  const [query, setQuery] = useState('')

  return (
    <>
      <h1 className="mb-3 text-3xl font-bold">AI Room Search</h1>
      <input className={input} placeholder="Search in Hindi or English..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <p className="mb-4 text-gray-600">AI search is not connected yet. Showing sample results.</p>
      <RoomList list={rooms.slice(0, 2)} />
    </>
  )
}

function RoomDetails() {
  const { id } = useParams()
  const room = rooms.find((r) => r.id === Number(id))
  if (!room) return <p>Room not found.</p>

  return (
    <div className={box}>
      <div className="mb-3 flex h-52 items-center justify-center rounded-lg bg-gray-200 text-gray-500">Room photo</div>
      <h2 className="text-2xl font-bold">{room.name}</h2>
      <p>Rent: ₹{room.rent}/month</p>
      <p>Distance: {room.distance} km</p>
      <p>Owner contact: {room.contact}</p>
    </div>
  )
}

function Dashboard() {
  return (
    <div className={box}>
      <h2 className="mb-2 text-2xl font-bold">My Dashboard</h2>
      <p className="mb-4 text-gray-600">Your recent searches and saved rooms will appear here.</p>
      <h3 className="font-semibold">Recent searches</h3>
      <p className="mb-3">No recent searches.</p>
      <h3 className="font-semibold">Saved rooms</h3>
      <p className="mb-3">No saved rooms.</p>
      <div className="flex gap-4 text-blue-600">
        <Link to="/login">Login / Sign up</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </div>
  )
}

function Login() {
  return (
    <form className={box} onSubmit={(e) => e.preventDefault()}>
      <h2 className="mb-2 text-2xl font-bold">Login / Sign up</h2>
      <p className="mb-4 text-gray-600">Sign in to save rooms.</p>
      <input className={input} type="email" placeholder="Email" required />
      <input className={input} type="password" placeholder="Password" required />
      <button className={button} type="submit">Login</button>
      <p className="mt-3">New user? Sign up</p>
    </form>
  )
}

function Settings() {
  return (
    <form className={box} onSubmit={(e) => e.preventDefault()}>
      <h2 className="mb-2 text-2xl font-bold">Settings</h2>
      <p className="mb-4 text-gray-600">Set your college and preferred distance.</p>
      <input className={input} placeholder="Name" />
      <input className={input} placeholder="College name" />
      <input className={input} type="number" min="0" step="0.1" placeholder="Preferred distance (km)" />
      <button className={button} type="submit">Save</button>
    </form>
  )
}

function About() {
  return (
    <div className={box}>
      <h2 className="mb-2 text-2xl font-bold">About RoomNear</h2>
      <p>RoomNear helps new college students find rooms for rent near their college.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">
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
      </div>
    </BrowserRouter>
  )
}
