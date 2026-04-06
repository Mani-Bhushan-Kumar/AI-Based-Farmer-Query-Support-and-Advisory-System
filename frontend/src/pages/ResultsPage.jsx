import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaFilter, FaDownload, FaExternalLinkAlt } from 'react-icons/fa'

import Card from '../components/Card'

const ResultsPage = ({ toggleChatbot }) => {
  const location = useLocation()
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    sortBy: 'relevance',
    filterType: 'all'
  })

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

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  useEffect(() => {
    // Simulate fetching results based on query params
    const query = new URLSearchParams(location.search).get('query')
    
    // Simulate API call with timeout
    setLoading(true)
    setTimeout(() => {
      try {
        // Mock results data
        const mockResults = [
          {
            id: 1,
            title: 'Wheat Cultivation Techniques',
            type: 'article',
            source: 'Agricultural Extension Services',
            date: '2023-10-15',
            summary: 'Modern techniques for wheat cultivation including soil preparation, seed selection, and irrigation methods.',
            url: '#',
            relevanceScore: 95
          },
          {
            id: 2,
            title: 'PM-KISAN Scheme Details',
            type: 'scheme',
            source: 'Ministry of Agriculture',
            date: '2023-09-22',
            summary: 'Details about the PM-KISAN scheme including eligibility criteria, benefits, and application process.',
            url: '#',
            relevanceScore: 88
          },
          {
            id: 3,
            title: 'Monsoon Forecast for Kharif Season',
            type: 'weather',
            source: 'Meteorological Department',
            date: '2023-11-01',
            summary: 'Detailed forecast for the upcoming monsoon season and its impact on kharif crops.',
            url: '#',
            relevanceScore: 82
          },
          {
            id: 4,
            title: 'Organic Farming Certification Process',
            type: 'guide',
            source: 'Organic Certification Agency',
            date: '2023-08-10',
            summary: 'Step-by-step guide for obtaining organic farming certification for your produce.',
            url: '#',
            relevanceScore: 75
          },
        ]

        setResults(mockResults)
        setLoading(false)
      } catch (err) {
        setError('Failed to fetch results. Please try again.')
        setLoading(false)
      }
    }, 1500)
  }, [location.search])

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const getFilteredAndSortedResults = () => {
    let filtered = [...results]
    
    // Apply type filter
    if (filters.filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filters.filterType)
    }
    
    // Apply sorting
    if (filters.sortBy === 'relevance') {
      filtered.sort((a, b) => b.relevanceScore - a.relevanceScore)
    } else if (filters.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
    }
    
    return filtered
  }

  const filteredResults = getFilteredAndSortedResults()

  const getTypeIcon = (type) => {
    switch (type) {
      case 'article':
        return <span className="badge badge-green">Article</span>
      case 'scheme':
        return <span className="badge bg-blue-100 text-blue-800">Scheme</span>
      case 'weather':
        return <span className="badge bg-yellow-100 text-yellow-800">Weather</span>
      case 'guide':
        return <span className="badge bg-purple-100 text-purple-800">Guide</span>
      default:
        return <span className="badge bg-gray-100 text-gray-800">{type}</span>
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Back button */}
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center text-krishi-green-700 hover:text-krishi-green-800">
          <FaArrowLeft className="mr-2" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Search results header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Search Results
        </h1>
        <p className="text-gray-600">
          Showing results for: <span className="font-medium">{new URLSearchParams(location.search).get('query') || 'All topics'}</span>
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center">
            <FaFilter className="text-gray-500 mr-2" />
            <span className="text-gray-700 font-medium">Filter Results:</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <label htmlFor="filterType" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                id="filterType"
                name="filterType"
                value={filters.filterType}
                onChange={handleFilterChange}
                className="select"
              >
                <option value="all">All Types</option>
                <option value="article">Articles</option>
                <option value="scheme">Schemes</option>
                <option value="weather">Weather</option>
                <option value="guide">Guides</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select
                id="sortBy"
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="select"
              >
                <option value="relevance">Relevance</option>
                <option value="date">Date (Newest)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-krishi-green-600"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          {error}
        </div>
      ) : (
        <>
          <p className="text-gray-600 mb-4">{filteredResults.length} results found</p>
          
          <motion.div 
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredResults.length > 0 ? (
              filteredResults.map(result => (
                <motion.div key={result.id} variants={itemVariants}>
                  <Card className="hover:border-krishi-green-300 transition-colors border border-transparent">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {getTypeIcon(result.type)}
                          <span className="text-sm text-gray-500">{result.source} • {result.date}</span>
                        </div>
                        <h3 className="text-lg font-medium text-gray-800 mb-2">{result.title}</h3>
                        <p className="text-gray-600">{result.summary}</p>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-3 md:mt-0">
                        {result.type === 'scheme' && (
                          <button className="btn-secondary flex items-center text-sm">
                            <FaDownload className="mr-1" /> Download
                          </button>
                        )}
                        <Link to={result.url} className="btn-primary flex items-center text-sm">
                          <FaExternalLinkAlt className="mr-1" /> View
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-500 mb-4">No results match your filters</p>
                <button 
                  onClick={() => setFilters({ sortBy: 'relevance', filterType: 'all' })}
                  className="btn-secondary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>
          
          {/* Ask chatbot CTA */}
          <div className="mt-10 bg-krishi-green-50 border border-krishi-green-100 rounded-lg p-6 text-center">
            <h3 className="text-xl font-medium text-krishi-green-800 mb-2">Didn't find what you're looking for?</h3>
            <p className="text-krishi-green-700 mb-4">Ask our Digital Krishi Officer for personalized assistance</p>
            <button 
              onClick={toggleChatbot}
              className="btn-primary inline-flex items-center"
            >
              Ask Digital Krishi Officer
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ResultsPage