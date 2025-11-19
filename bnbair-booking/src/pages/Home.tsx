// src/pages/Home.tsx
import { FormEvent, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { listingsAPI } from '../services/api'
import { Listing, SearchFilters } from '../types'
import Header from '../components/Header'
import React from 'react'

type HomeProps = {
  onSearch?: (filters: SearchFilters) => void
}

export default function Home({ onSearch }: HomeProps) {
  const [where, setWhere] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [listings, setListings] = useState<Listing[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    // Fetch listings on component mount
    listingsAPI.getAll()
      .then(setListings)
      .catch(err => console.error('Failed to load listings:', err))
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    if (onSearch) {
      onSearch({
        where,
        checkIn,
        checkOut,
        guests,
      })
    } else {
      const params = new URLSearchParams({
        place: where,
        from: checkIn,
        to: checkOut,
        guests: guests.toString(),
      })
      navigate(`/results?${params.toString()}`)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div className="gradient-hero py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-gray mb-3">
            Book your creative stay!
          </h2>
          <p className="text-medium-gray text-base mb-6">
            Book houses and apartments selected by us for the ultimate creative stay.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-2xl p-4 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
          >
            <div className="text-left">
              <label className="block text-xs text-medium-gray mb-1">Where</label>
              <input
                className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-500"
                placeholder="Search destinations"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
              />
            </div>
            <div className="text-left">
              <label className="block text-xs text-medium-gray mb-1">Check in</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-500"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="text-left">
              <label className="block text-xs text-medium-gray mb-1">Check out</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-500"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div className="text-left">
              <label className="block text-xs text-medium-gray mb-1">Guests</label>
              <select
                className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm text-dark-gray"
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
            <button className="bg-primary-blue text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-opacity-90">
              🔍 Search
            </button>
          </form>
        </div>
      </div>

      {/* Popular Places & Inspiration */}
      <div className="bg-beige py-12">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <section>
            <h2 className="text-3xl font-bold text-medium-gray mb-6">Popular places</h2>
            <div className="bg-white rounded-2xl shadow-lg divide-y">
              {['Berlin', 'Marseille', 'Edinburg', 'Helsinki', 'Malmö'].map(
                (city) => (
                  <button
                    key={city}
                    className="w-full text-left px-5 py-4 flex flex-col hover:bg-gray-50 transition"
                    onClick={() =>
                      navigate(`/results?place=${encodeURIComponent(city)}&guests=2`)
                    }
                  >
                    <span className="text-dark-gray font-medium text-base">{city}</span>
                    <span className="text-primary-blue text-sm">Explore apartments</span>
                  </button>
                )
              )}
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-medium-gray mb-6">Inspiration</h2>
            <div className="space-y-5">
              {listings.slice(0, 2).map((l) => (
                <img
                  key={l._id}
                  src={l.image}
                  alt={l.title}
                  className="w-full rounded-[2rem] h-64 object-cover shadow-lg"
                />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="gradient-hero h-24"></div>
    </div>
  )
}
