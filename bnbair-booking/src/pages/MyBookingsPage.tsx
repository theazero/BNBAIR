import { useEffect, useState } from 'react'
import { Booking } from '../types'
import { bookingsAPI, auth } from '../services/api'
import Header from '../components/Header'

type MyBookingsPageProps = {
  onBack: () => void
}

export default function MyBookingsPage({ onBack }: MyBookingsPageProps) {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Always try to fetch from backend first
        const data = await bookingsAPI.getAll()
        setBookings(data)
        
        // Also merge with localStorage bookings if any exist
        const stored = localStorage.getItem('bookings')
        if (stored) {
          const localBookings = JSON.parse(stored)
          // Combine and deduplicate bookings
          const allBookings = [...data, ...localBookings]
          const uniqueBookings = allBookings.filter((booking, index, self) =>
            index === self.findIndex((b) => 
              b.listingId === booking.listingId && 
              b.checkIn === booking.checkIn && 
              b.checkOut === booking.checkOut
            )
          )
          setBookings(uniqueBookings)
        }
      } catch (error) {
        console.error('Failed to load bookings from backend:', error)
        // Fall back to localStorage only
        const stored = localStorage.getItem('bookings')
        if (stored) {
          const parsed = JSON.parse(stored)
          setBookings(parsed)
        }
      } finally {
        setLoading(false)
      }
    }
    
    fetchBookings()
  }, [])

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <p>Loading bookings...</p>
      </div>
    )
  }

  if (!bookings.length) {
    return (
      <div className="min-h-screen">
        {/* Header */}
        <Header showBackButton onBack={onBack} />

        {/* Content */}
        <div className="gradient-hero min-h-screen py-8">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-dark-gray text-center mb-6">My bookings</h2>
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <p className="text-medium-gray text-sm">You don&apos;t have any bookings yet.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header showBackButton onBack={onBack} />

      {/* Content */}
      <div className="gradient-hero min-h-screen py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-dark-gray text-center mb-6">My bookings</h2>

          <div className="space-y-3">
            {bookings.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-4 flex flex-col md:flex-row items-start md:items-center justify-between"
              >
                <div>
                  <div className="text-base font-medium text-dark-gray mb-1">
                    {(b as any).city} – {(b as any).title}
                  </div>
                  <div className="text-sm text-medium-gray">
                    {(b as any).checkIn} → {(b as any).checkOut} · {(b as any).guests} guests
                  </div>
                </div>
                <div className="text-lg font-semibold text-dark-gray mt-2 md:mt-0">
                  {(b as any).totalPrice} €
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
