import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const SearchFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    season: 'All',
    category: 'All',
    duration: 'All',
    searchQuery: ''
  })

  const seasons = ['All', 'Kharif', 'Rabi', 'Zaid', 'Perennial']
  const categories = ['All', 'Cereals', 'Pulses', 'Oilseeds', 'Vegetables', 'Fruits', 'Spices', 'Flowers', 'Fiber Crops', 'Plantation Crops', 'Medicinal']
  const durations = ['All', 'Short (< 90 days)', 'Medium (90-150 days)', 'Long (> 150 days)']

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  // Notify parent component when filters change
  useEffect(() => {
    onFilterChange(filters)
  }, [filters, onFilterChange])

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-md p-4 mb-6"
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Filter Crops</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search Input */}
        <div>
          <label htmlFor="search" className="label">Search</label>
          <div className="relative">
            <input
              type="text"
              id="search"
              placeholder="Search crops..."
              className="input pl-10"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Season Filter */}
        <div>
          <label htmlFor="season" className="label">Season</label>
          <select
            id="season"
            className="select"
            value={filters.season}
            onChange={(e) => handleFilterChange('season', e.target.value)}
          >
            {seasons.map(season => (
              <option key={season} value={season}>{season}</option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label htmlFor="category" className="label">Category</label>
          <select
            id="category"
            className="select"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Duration Filter */}
        <div>
          <label htmlFor="duration" className="label">Duration</label>
          <select
            id="duration"
            className="select"
            value={filters.duration}
            onChange={(e) => handleFilterChange('duration', e.target.value)}
          >
            {durations.map(duration => (
              <option key={duration} value={duration}>{duration}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Reset Filters Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => setFilters({
            season: 'All',
            category: 'All',
            duration: 'All',
            searchQuery: ''
          })}
          className="text-sm text-krishi-green-600 hover:text-krishi-green-800 font-medium"
        >
          Reset Filters
        </button>
      </div>
    </motion.div>
  )
}

export default SearchFilters