'use client'
import { useUser } from '../contexts/UserContext'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Navbar() {
  const { user, loading, logout } = useUser()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    router.push('/')
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  // Don't render anything until loading is complete to prevent hydration mismatch
  if (loading) {
    return (
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">Interview Drills</h1>
            </div>
            <div className="flex items-center">
              <div className="w-24 h-8 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">Interview Drills</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="/" className="text-gray-700 hover:text-gray-900">Home</a>
            <a href="/drills" className="text-gray-700 hover:text-gray-900">Drills</a>
            
            {user ? (
              <>
                <a href="/dashboard" className="text-gray-700 hover:text-gray-900">Dashboard</a>
                <div className="flex items-center space-x-3">
                  {user.user.picture && (
                    <img 
                      src={user.user.picture} 
                      alt={user.user.name}
                      className="w-8 h-8 rounded-full"
                    />
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-gray-900 text-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <a 
                href="/api/auth/google" 
                className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                Sign In with Google
              </a>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-gray-900 focus:outline-none focus:text-gray-900 p-2"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <a 
                href="/" 
                className="text-gray-700 hover:text-gray-900 px-2 py-1"
                onClick={closeMenu}
              >
                Home
              </a>
              <a 
                href="/drills" 
                className="text-gray-700 hover:text-gray-900 px-2 py-1"
                onClick={closeMenu}
              >
                Drills
              </a>
              
              {user ? (
                <>
                  <a 
                    href="/dashboard" 
                    className="text-gray-700 hover:text-gray-900 px-2 py-1"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </a>
                  <div className="flex items-center space-x-3 px-2 py-2 border-t border-gray-100">
                    {user.user.picture && (
                      <img 
                        src={user.user.picture} 
                        alt={user.user.name}
                        className="w-8 h-8 rounded-full"
                      />
                    )}
                    <div className="flex flex-col flex-1">
                      <span className="text-sm font-medium text-gray-900">{user.user.name}</span>
                      <button
                        onClick={handleLogout}
                        className="text-gray-600 hover:text-gray-900 text-sm text-left mt-1"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="px-2">
                  <a 
                    href="/api/auth/google" 
                    className="block w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-center"
                    onClick={closeMenu}
                  >
                    Sign In with Google
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}