import { useState } from 'react'
import {
  Routes,
  Route,
  useNavigate,
  useParams,
} from 'react-router-dom'

import Home from './pages/Home'
import Results from './pages/Results'
import BookingPage from './pages/BookingPage'
import ConfirmationPage from './pages/ConfirmationPage'
import MyBookingsPage from './pages/MyBookingsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { SearchFilters, Booking } from './types'

// =============== HUVUD-APP ===============

function App() {
  const [filters, setFilters] = useState<SearchFilters>({
    where: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
  })

  const [booking, setBooking] = useState<Booking | null>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="min-h-screen bg-sand">
      <Routes>
        <Route
          path="/"
          element={<HomeRoute setFilters={setFilters} />}
        />

        <Route
          path="/results"
          element={<ResultsRoute filters={filters} />}
        />

        <Route
          path="/booking/:id"
          element={
            <BookingRoute
              filters={filters}
              setBooking={setBooking}
            />
          }
        />

        <Route
          path="/confirmation"
          element={<ConfirmationRoute booking={booking} />}
        />

        <Route
          path="/mybookings"
          element={<MyBookingsRoute />}
        />

        <Route
          path="/login"
          element={
            <LoginRoute
              onLogin={() => setIsLoggedIn(true)}
            />
          }
        />

        <Route
          path="/register"
          element={
            <RegisterRoute
              onRegister={() => setIsLoggedIn(true)}
            />
          }
        />
      </Routes>
    </div>
  )
}

export default App

// =============== ROUTE-WRAPPERS ===============

type HomeRouteProps = { setFilters: (f: SearchFilters) => void }

function HomeRoute({ setFilters }: HomeRouteProps) {
  const navigate = useNavigate()
  const handleSearch = (searchFilters: SearchFilters) => {
    setFilters(searchFilters)
    navigate('/results')
  }
  return <Home onSearch={handleSearch} />
}

type ResultsRouteProps = { filters: SearchFilters }

function ResultsRoute({ filters }: ResultsRouteProps) {
  const navigate = useNavigate()
  const handleSelectListing = (id: string) => {
    navigate(`/booking/${id}`)
  }
  return (
    <Results
      filters={filters}
      onSelectListing={handleSelectListing}
      onBack={() => navigate('/')}
    />
  )
}

type BookingRouteProps = {
  filters: SearchFilters
  setBooking: (b: Booking) => void
}

function BookingRoute({ filters, setBooking }: BookingRouteProps) {
  const { id } = useParams()
  const navigate = useNavigate()
  const listingId = id || ''  // MongoDB ObjectId is a string

  const handleConfirm = (bookingData: Booking) => {
    setBooking(bookingData)
    const existing = JSON.parse(localStorage.getItem('bookings') || '[]')
    existing.push(bookingData)
    localStorage.setItem('bookings', JSON.stringify(existing))
    navigate('/confirmation')
  }

  return (
    <BookingPage
      listingId={listingId}
      filters={filters}
      onConfirm={handleConfirm}
      onBack={() => navigate('/results')}
    />
  )
}

type ConfirmationRouteProps = { booking: Booking | null }

function ConfirmationRoute({ booking }: ConfirmationRouteProps) {
  const navigate = useNavigate()

  if (!booking) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p>No booking found.</p>
        <button onClick={() => navigate('/')} className="mt-4 underline">
          Back to home
        </button>
      </div>
    )
  }

  return <ConfirmationPage booking={booking} onBack={() => navigate('/')} />
}

function MyBookingsRoute() {
  const navigate = useNavigate()
  return <MyBookingsPage onBack={() => navigate('/')} />
}

// ---- Login / Register wrappers ----

type LoginRouteProps = { onLogin: () => void }

function LoginRoute({ onLogin }: LoginRouteProps) {
  const navigate = useNavigate()

  return (
    <LoginPage
      onLogin={() => {
        onLogin()
        navigate('/')
      }}
      onSwitchToRegister={() => navigate('/register')}
      onBack={() => navigate('/')}
    />
  )
}

type RegisterRouteProps = { onRegister: () => void }

function RegisterRoute({ onRegister }: RegisterRouteProps) {
  const navigate = useNavigate()

  return (
    <RegisterPage
      onRegister={() => {
        onRegister()
        navigate('/')
      }}
      onSwitchToLogin={() => navigate('/login')}
      onBack={() => navigate('/')}
    />
  )
}
