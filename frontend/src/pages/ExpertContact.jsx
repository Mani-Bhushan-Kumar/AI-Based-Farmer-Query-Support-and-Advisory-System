import { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { FaUser, FaPhone, FaMapMarkerAlt, FaSeedling, FaQuestionCircle, FaComment, FaCheck } from 'react-icons/fa'

const ExpertContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    crop: '',
    queryType: 'General',
    message: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const queryTypes = [
    'General',
    'Crop Disease',
    'Pest Control',
    'Soil Health',
    'Irrigation',
    'Fertilizers',
    'Market Prices',
    'Weather Related',
    'Machinery',
    'Other'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^\d{10}$/.test(formData.phone.trim())) newErrors.phone = 'Enter a valid 10-digit number'
    if (!formData.location.trim()) newErrors.location = 'Location is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      const response = await axios.post(
        'http://localhost:8080/expert-contact/submit', // Make sure this matches your backend
        formData,
        { headers: { 'Content-Type': 'application/json' } }
      )

      // Success alert
      alert(response.data)

      // Reset form
      setFormData({
        name: '',
        phone: '',
        location: '',
        crop: '',
        queryType: 'General',
        message: ''
      })
    } catch (error) {
      console.error(error)
      alert('Error submitting query: ' + (error.response?.data || error.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Agricultural Experts</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized advice from our team of agricultural experts for your specific farming needs
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 bg-krishi-green-600 text-white">
              <h3 className="text-xl font-semibold">Expert Contact Form</h3>
              <p className="mt-1 text-white text-opacity-90">
                Fill out the form below and our experts will get back to you within 24-48 hours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={`input pl-10 ${errors.name ? 'border-red-500' : ''}`} placeholder="Your full name" />
                </div>
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaPhone className="text-gray-400" />
                  </div>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={`input pl-10 ${errors.phone ? 'border-red-500' : ''}`} placeholder="Your 10-digit phone number" />
                </div>
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              {/* Location */}
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMapMarkerAlt className="text-gray-400" />
                  </div>
                  <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className={`input pl-10 ${errors.location ? 'border-red-500' : ''}`} placeholder="Village, District, State" />
                </div>
                {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
              </div>

              {/* Crop & Query Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="crop" className="block text-sm font-medium text-gray-700 mb-1">Crop (Optional)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaSeedling className="text-gray-400" />
                    </div>
                    <input type="text" id="crop" name="crop" value={formData.crop} onChange={handleChange} className="input pl-10" placeholder="e.g. Rice, Wheat, Cotton" />
                  </div>
                </div>

                <div>
                  <label htmlFor="queryType" className="block text-sm font-medium text-gray-700 mb-1">Query Type *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaQuestionCircle className="text-gray-400" />
                    </div>
                    <select id="queryType" name="queryType" value={formData.queryType} onChange={handleChange} className="input pl-10">
                      {queryTypes.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Query *</label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <FaComment className="text-gray-400" />
                  </div>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" className={`input pl-10 ${errors.message ? 'border-red-500' : ''}`} placeholder="Describe your farming query or issue in detail" />
                </div>
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button type="submit" disabled={loading} className="w-full bg-krishi-green-600 text-white py-3 px-4 rounded-md hover:bg-krishi-green-700 transition duration-200 flex items-center justify-center">
                  <span>{loading ? 'Submitting...' : 'Submit Query'}</span>
                  <FaCheck className="ml-2" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ExpertContact
