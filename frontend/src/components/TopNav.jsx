import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const TopNav = ({ toggleSideNav, toggleChatbot }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu)
  }

  return (
    <header className="bg-white shadow-sm z-10">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left section - Logo and toggle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSideNav}
            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-krishi-green-500"
            aria-label="Toggle sidebar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-krishi-green-600 text-white p-1 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium md:hidden">DKO</span>
          </Link>
        </div>

        {/* Center section - Heading + Description */}
        <div className="hidden md:flex flex-col items-center text-center">
          <h1 className="text-xl font-display font-semibold text-krishi-green-800">
            Welcome to Digital Krishi Officer
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Please tell us about your farm to get personalized recommendations
          </p>
        </div>

        {/* Right section - Profile */}
        <div className="relative">
          <button
            onClick={toggleProfileMenu}
            className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-krishi-green-500 rounded-full"
            aria-label="Open user menu"
          >
            <div className="w-10 h-10 rounded-full bg-soil-brown-500 flex items-center justify-center text-white font-medium">
              <span>FK</span>
            </div>
            <span className="hidden md:inline-block text-sm font-medium text-gray-700">Farmer Kisan</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>

          {/* Profile dropdown menu */}
          {showProfileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5"
            >
              <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Profile
              </Link>
              <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                Settings
              </Link>
              <div className="border-t border-gray-100"></div>
              {/* ✅ Enabled logout/login button */}
              <Link
                to="/"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Logout
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  )
}

export default TopNav
