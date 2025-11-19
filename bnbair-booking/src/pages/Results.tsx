import { useSearchParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { listingsAPI } from '../services/api'
import { Listing } from '../types'
import Header from '../components/Header'
import React from 'react'

export default function Results() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)

  const place = params.get('place') || ''
  const guests = Number(params.get('guests') || '1')

  useEffect(() => {
    setLoading(true)
    listingsAPI.search(place, guests)
      .then(setListings)
      .catch(err => console.error('Failed to load listings:', err))
      .finally(() => setLoading(false))
  }, [place, guests])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p>Loading listings...</p>
      </div>
    )
  }

  const filtered = listings

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header showBackButton onBack={() => navigate('/')} />

      {/* Content */}
      <div className="gradient-hero py-8 min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-gray text-center mb-8">
            Available Creative Stays For Chosen Period:
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((l) => (
              <div key={l._id} className="flex flex-col items-center">
                <h3 className="text-lg font-medium text-medium-gray mb-3">{l.city}</h3>
                <div className="w-full bg-white rounded-2xl shadow-md overflow-hidden mb-3">
                  <img
                    src={l.image}
                    alt={l.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <button
                  className="bg-primary-blue text-white px-5 py-1.5 rounded-md text-sm font-medium hover:bg-opacity-90 uppercase"
                  onClick={() => navigate(`/booking/${l._id}`)}
                >
                  Create Here
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
