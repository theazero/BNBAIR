import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth } from '../services/api'
import React from 'react'

type HeaderProps = {
  showBackButton?: boolean
  onBack?: () => void
}

export default function Header({ showBackButton, onBack }: HeaderProps) {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const user = auth.getUser()
  const isLoggedIn = auth.isAuthenticated()

  const handleLogout = () => {
    auth.setToken('')
    auth.setUser({} as any)
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    setShowMenu(false)
    navigate('/')
  }

  return (
    <header className="bg-beige py-4 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {showBackButton && onBack && (
          <button onClick={onBack} className="text-2xl hover:opacity-70">←</button>
        )}
        <h1 
          className="text-primary-blue text-xl font-medium cursor-pointer hover:opacity-80"
          onClick={() => navigate('/')}
        >
          bnbair
        </h1>
      </div>

      {/* User Menu */}
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          {isLoggedIn && user?.name ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-dark-gray hidden sm:inline">{user.name}</span>
              <div className="w-8 h-8 rounded-full bg-primary-blue text-white flex items-center justify-center font-medium">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm text-dark-gray hidden sm:inline">Account</span>
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          )}
        </button>

        {/* Dropdown Menu */}
        {showMenu && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      navigate('/mybookings')
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-dark-gray hover:bg-gray-100 transition"
                  >
                    My Bookings
                  </button>
                  <hr className="my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      navigate('/login')
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-dark-gray hover:bg-gray-100 transition"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      navigate('/register')
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-dark-gray hover:bg-gray-100 transition"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  )
}

