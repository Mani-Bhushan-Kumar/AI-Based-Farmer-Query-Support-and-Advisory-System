import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaDownload } from 'react-icons/fa'

const SchemeTable = ({ schemes }) => {
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredSchemes = schemes.filter(scheme => 
    scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.details.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Search bar */}
      <div className="p-4 border-b">
        <div className="relative">
          <input
            type="text"
            placeholder="Search schemes..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sr. No
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Publish Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredSchemes.length > 0 ? (
              filteredSchemes.map((scheme) => (
                <motion.tr 
                  key={scheme.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {scheme.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {scheme.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(scheme.publishDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <div className="flex items-center justify-between">
                      <span className="mr-4">{scheme.details}</span>
                      <a 
                        href={scheme.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-krishi-green-600 hover:text-krishi-green-800 flex items-center"
                      >
                        {scheme.link.includes('download') ? (
                          <>
                            <span className="mr-1">Download</span>
                            <FaDownload />
                          </>
                        ) : (
                          <>
                            <span className="mr-1">Details</span>
                            <FaExternalLinkAlt />
                          </>
                        )}
                      </a>
                    </div>
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">
                  No schemes found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Official reference note */}
      <div className="p-4 bg-gray-50 border-t">
        <p className="text-sm text-gray-600">
          For official applying and latest details, refer: 
          <a 
            href="https://agriwelfare.gov.in/en/Major" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-krishi-green-600 hover:text-krishi-green-800 ml-1"
          >
            https://agriwelfare.gov.in/en/Major
          </a>
        </p>
      </div>
    </div>
  )
}

export default SchemeTable