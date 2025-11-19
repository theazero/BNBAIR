import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { listingsAPI, bookingsAPI, auth } from '../services/api'
import { SearchFilters, Booking, Listing } from '../types'
import Header from '../components/Header'

type BookingPageProps = {
  listingId: string  // MongoDB ObjectId
  filters: SearchFilters
  onConfirm: (booking: Booking) => void
  onBack: () => void
}

export default function BookingPage({
  listingId,
  filters,
  onConfirm,
  onBack,
}: BookingPageProps) {
  const navigate = useNavigate()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkIn, setCheckIn] = useState(filters.checkIn || '')
  const [checkOut, setCheckOut] = useState(filters.checkOut || '')
  const [guests, setGuests] = useState(filters.guests || 2)
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    listingsAPI.getById(listingId)
      .then(setListing)
      .catch(err => console.error('Failed to load listing:', err))
      .finally(() => setLoading(false))
  }, [listingId])

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1
    const from = new Date(checkIn)
    const to = new Date(checkOut)
    const diff = to.getTime() - from.getTime()
    const d = Math.ceil(diff / (1000 * 60 * 60 * 24))
    return d > 0 ? d : 1
  }, [checkIn, checkOut])

  const totalPrice = listing ? nights * listing.pricePerNight : 0

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header showBackButton onBack={onBack} />
        <div className="gradient-hero min-h-screen flex items-center justify-center">
          <p className="text-dark-gray">Loading...</p>
        </div>
      </div>
    )
  }

  // fallback om nåt är knas i id
  if (!listing) {
    return (
      <div className="min-h-screen">
        <Header showBackButton onBack={onBack} />
        <div className="gradient-hero min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-dark-gray mb-4">Listing not found.</p>
            <button onClick={onBack} className="bg-primary-blue text-white px-4 py-2 rounded-md">
              Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleConfirm = async () => {
    if (!listing) return

    const bookingData = {
      listingId: listingId,
      checkIn,
      checkOut,
      guests,
      totalPrice,
    }

    try {
      // Try to save to backend
      const user = auth.getUser()
      const savedBooking = await bookingsAPI.create({
        ...bookingData,
        city: listing.city,
        title: listing.title,
        userEmail: user?.email,
        userName: user?.name,
      })

      // Also save to localStorage as backup
      const existing = JSON.parse(localStorage.getItem('bookings') || '[]')
      existing.push({
        ...savedBooking,
        city: listing.city,
        title: listing.title,
      })
      localStorage.setItem('bookings', JSON.stringify(existing))

      // Show popup instead of navigating
      setShowPopup(true)
    } catch (error) {
      console.error('Failed to create booking:', error)
      // Fall back to localStorage only
      const fallbackBooking = {
        listingId: listingId,
        city: listing.city,
        title: listing.title,
        checkIn,
        checkOut,
        guests,
        totalPrice,
      } as Booking

      const existing = JSON.parse(localStorage.getItem('bookings') || '[]')
      existing.push(fallbackBooking)
      localStorage.setItem('bookings', JSON.stringify(existing))

      // Show popup
      setShowPopup(true)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header showBackButton onBack={onBack} />

      {/* Content */}
      <div className="gradient-hero py-8 min-h-screen">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-dark-gray text-center mb-6">
            Confirm Booking
          </h2>

          {/* Booking Form */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
            <h3 className="text-xl font-medium text-medium-gray text-center mb-5">
              {listing.city}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
              <div className="flex flex-col">
                <label className="text-xs text-medium-gray mb-1">Check in</label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-500"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-medium-gray mb-1">Check out</label>
                <input
                  type="date"
                  className="border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-500"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-medium-gray mb-1">Guests</label>
                <select
                  className="border border-gray-300 rounded-md px-2 py-1.5 text-sm text-dark-gray"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleConfirm}
                className="bg-primary-blue text-white px-6 py-1.5 rounded-md text-sm font-medium hover:bg-opacity-90 uppercase"
              >
                Confirm
              </button>
            </div>
          </div>

          {/* Large Image */}
          <div className="w-full">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full rounded-2xl shadow-md object-cover"
            />
          </div>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => navigate('/')}>
          <div className="popup-content max-w-lg" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-3xl font-bold text-dark-gray text-center mb-4">
              Booking confirmed!
            </h2>
            <button 
              onClick={() => navigate('/')}
              className="bg-primary-blue text-white px-6 py-2 rounded-md font-medium hover:bg-opacity-90 w-full"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
