import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

// Icons
import {
  FaHome,
  FaComments,
  FaSeedling,
  FaCloudSun,
  FaFileAlt,
  FaUserTie,
  FaCommentDots,
  FaQuestionCircle,
  FaStore // 🛒 Market Icon
} from 'react-icons/fa'

const SideNav = ({ isOpen, toggleSideNav }) => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FaHome className="w-5 h-5" /> },
    { name: 'Ask Query', path: '/ask-query', icon: <FaComments className="w-5 h-5" /> },
    { name: 'Crop Advisory', path: '/crop-advisory', icon: <FaSeedling className="w-5 h-5" /> },
    { name: 'Weather Updates', path: '/weather-updates', icon: <FaCloudSun className="w-5 h-5" /> },
    { name: 'Schemes', path: '/schemes', icon: <FaFileAlt className="w-5 h-5" /> },
    { name: 'Market', path: '/market', icon: <FaStore className="w-5 h-5" /> }, // ✅ New Market option
    { name: 'Expert Contact', path: '/expert-contact', icon: <FaUserTie className="w-5 h-5" /> },
    { name: 'Feedback', path: '/feedback', icon: <FaCommentDots className="w-5 h-5" /> },
    { name: 'Help', path: '/help', icon: <FaQuestionCircle className="w-5 h-5" /> },
    { name: 'FAQ', path: '/faq', icon: <FaFileAlt className="w-5 h-5" /> }, // ✅ fixed
  ]

  return (
    <>
      <AnimatePresence>
        {/* Mobile overlay */}
        {isOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
            onClick={toggleSideNav}
          />
        )}

        {/* Sidebar */}
        <motion.aside
          initial={{ width: isOpen ? 250 : 0, x: isOpen ? 0 : -250 }}
          animate={{ width: isOpen ? 250 : 0, x: isOpen ? 0 : -250 }}
          exit={{ width: 0, x: -250 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`fixed md:relative h-full bg-white shadow-lg z-30 overflow-hidden ${isOpen ? 'block' : 'hidden md:block'}`}
        >
          <div className="flex flex-col h-full">
            {/* Logo and close button */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-2">
                <div className="bg-krishi-green-600 text-white p-1 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="font-display font-semibold text-krishi-green-800">Digital Krishi</span>
              </div>
              <button
                onClick={toggleSideNav}
                className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-krishi-green-500"
                aria-label="Close sidebar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex-1 overflow-y-auto py-4">
              <ul className="space-y-1 px-3">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${isActive
                          ? 'bg-krishi-green-100 text-krishi-green-800'
                          : 'text-gray-700 hover:bg-gray-100'
                        }`
                      }
                      onClick={() => window.innerWidth < 768 && toggleSideNav()}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t">
              <div className="bg-krishi-green-50 rounded-lg p-3">
                <h3 className="font-medium text-krishi-green-800 mb-1">Need help?</h3>
                <p className="text-sm text-krishi-green-700 mb-2">Contact our support team for assistance</p>
                <button className="w-full bg-krishi-green-600 text-white text-sm py-1.5 px-3 rounded-md hover:bg-krishi-green-700 transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>
    </>
  )
}

export default SideNav
