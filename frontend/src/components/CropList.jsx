import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Card from './Card'
import { FaSeedling } from 'react-icons/fa'

const CropList = ({ crops, filters }) => {
  const [filteredCrops, setFilteredCrops] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const cropsPerPage = 9

  // Apply filters to crops
  useEffect(() => {
    let result = [...crops]
    
    // Apply season filter
    if (filters.season !== 'All') {
      result = result.filter(crop => crop.season === filters.season)
    }
    
    // Apply category filter
    if (filters.category !== 'All') {
      result = result.filter(crop => crop.category === filters.category)
    }
    
    // Apply duration filter
    if (filters.duration !== 'All') {
      if (filters.duration === 'Short (< 90 days)') {
        result = result.filter(crop => {
          const days = crop.duration.match(/\d+/g)
          return days && days.length && parseInt(days[0]) < 90
        })
      } else if (filters.duration === 'Medium (90-150 days)') {
        result = result.filter(crop => {
          const days = crop.duration.match(/\d+/g)
          return days && days.length && parseInt(days[0]) >= 90 && parseInt(days[days.length > 1 ? 1 : 0]) <= 150
        })
      } else if (filters.duration === 'Long (> 150 days)') {
        result = result.filter(crop => {
          const days = crop.duration.match(/\d+/g)
          return days && days.length && parseInt(days[days.length > 1 ? 1 : 0]) > 150
        })
      }
    }
    
    // Apply search query
    if (filters.searchQuery.trim() !== '') {
      const query = filters.searchQuery.toLowerCase()
      result = result.filter(crop => 
        crop.name.toLowerCase().includes(query) || 
        crop.category.toLowerCase().includes(query) ||
        crop.briefDesc.toLowerCase().includes(query)
      )
    }
    
    setFilteredCrops(result)
    setCurrentPage(1) // Reset to first page when filters change
  }, [crops, filters])

  // Get current crops for pagination
  const indexOfLastCrop = currentPage * cropsPerPage
  const indexOfFirstCrop = indexOfLastCrop - cropsPerPage
  const currentCrops = filteredCrops.slice(indexOfFirstCrop, indexOfLastCrop)
  const totalPages = Math.ceil(filteredCrops.length / cropsPerPage)

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div>
      {filteredCrops.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-10"
        >
          <div className="text-krishi-green-500 mb-4">
            <FaSeedling className="inline-block w-12 h-12" />
          </div>
          <h3 className="text-xl font-medium text-gray-700 mb-2">No crops found</h3>
          <p className="text-gray-500">Try adjusting your filters to find more crops</p>
        </motion.div>
      ) : (
        <>
          <p className="text-gray-600 mb-4">Showing {filteredCrops.length} crops</p>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence>
              {currentCrops.map((crop) => (
                <motion.div
                  key={crop.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card 
                    title={crop.name}
                    icon={<FaSeedling />}
                    badge={{ text: crop.season, color: 
                      crop.season === 'Kharif' ? 'badge-green' : 
                      crop.season === 'Rabi' ? 'badge-brown' : 
                      'bg-blue-100 text-blue-800' 
                    }}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium text-gray-600">{crop.category}</span>
                        <span className="text-sm text-gray-500">{crop.duration}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{crop.briefDesc}</p>
                      <div className="border-t pt-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Expected Profit:</span>
                          <span className="text-krishi-green-600 font-semibold">{crop.expectedProfitRange}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <nav className="inline-flex rounded-md shadow">
                <button
                  onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-1 rounded-l-md border ${currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  Previous
                </button>
                
                {[...Array(totalPages).keys()].map(number => (
                  <button
                    key={number + 1}
                    onClick={() => paginate(number + 1)}
                    className={`px-3 py-1 border-t border-b ${currentPage === number + 1 ? 'bg-krishi-green-100 text-krishi-green-700 font-medium' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                  >
                    {number + 1}
                  </button>
                ))}
                
                <button
                  onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : totalPages)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-1 rounded-r-md border ${currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  Next
                </button>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default CropList