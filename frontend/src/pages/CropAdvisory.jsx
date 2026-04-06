import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import SearchFilters from '../components/SearchFilters'
import CropList from '../components/CropList'

const CropAdvisory = () => {
  const [crops, setCrops] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    season: 'All',
    category: 'All',
    duration: 'All',
    searchQuery: ''
  })

  useEffect(() => {
    // Fetch crops data from the JSON file
    const fetchCrops = async () => {
      try {
        setIsLoading(true)
        // In a real app, this would be an API call
        // For now, we're importing the JSON directly
        const response = await import('../data/crops.json')
        setCrops(response.default || [])
        setIsLoading(false)
      } catch (err) {
        console.error('Error loading crops data:', err)
        setError('Failed to load crops data. Please try again later.')
        setIsLoading(false)
      }
    }

    fetchCrops()
  }, [])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Crop Advisory</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the best crops to grow based on season, category, and duration. Get detailed information about expected profits and growing conditions.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Find the Perfect Crop</h3>
            <SearchFilters onFilterChange={handleFilterChange} />
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-krishi-green-600"></div>
            <p className="mt-4 text-gray-600">Loading crops data...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-krishi-green-600 text-white rounded-md hover:bg-krishi-green-700"
            >
              Try Again
            </button>
          </div>
        ) : (
          <CropList crops={crops} filters={filters} />
        )}
      </motion.div>
    </div>
  )
}

export default CropAdvisory