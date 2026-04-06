import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaChevronUp, FaLightbulb, FaSeedling, FaCloudSun, FaHandsHelping } from 'react-icons/fa'
import Card from '../components/Card'

const Help = () => {
  const [openFaqId, setOpenFaqId] = useState(null)

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id)
  }

  const faqs = [
    {
      id: 1,
      question: 'What is Digital Krishi Officer?',
      answer: 'Digital Krishi Officer is a digital platform designed to assist farmers with crop advisory, weather updates, government schemes information, and expert consultation. It aims to provide personalized farming recommendations and support through an easy-to-use interface.'
    },
    {
      id: 2,
      question: 'How can I get crop recommendations?',
      answer: 'You can get crop recommendations by visiting the Crop Advisory page. There, you can filter crops by season, category, and duration to find the most suitable options for your farming needs. Each crop comes with profit estimates and brief descriptions.'
    },
    {
      id: 3,
      question: 'How accurate is the weather information?',
      answer: 'The weather information is currently placeholder data. In the full version, it will be connected to reliable weather APIs to provide accurate forecasts for your specific location. The weather data will be updated regularly to ensure accuracy.'
    },
    {
      id: 4,
      question: 'How do I apply for government schemes?',
      answer: 'The Schemes page provides information about various government schemes available for farmers. For official application procedures and the latest details, please visit the official government portal mentioned on the Schemes page or contact your local agriculture office.'
    },
    {
      id: 5,
      question: 'How can I contact agricultural experts?',
      answer: 'You can reach out to agricultural experts by filling out the form on the Expert Contact page. Provide your details and specific query, and our experts will get back to you within 24-48 hours with personalized advice.'
    },
    {
      id: 6,
      question: 'Is my data secure on this platform?',
      answer: 'Yes, your data is secure. Currently, all data is stored locally on your device and is not transmitted to any external servers. In the full version, we will implement robust security measures to protect your information when connected to backend services.'
    },
    {
      id: 7,
      question: 'How can I provide feedback about the platform?',
      answer: 'You can share your feedback through the Feedback page. Rate your experience and provide comments on what you liked or how we can improve. Your feedback is valuable and helps us enhance the platform to better serve farmers.'
    }
  ]

  const quickTips = [
    {
      id: 1,
      title: 'Seasonal Planning',
      icon: <FaSeedling />,
      tips: [
        'Plan your crop rotation at least one season in advance',
        'Consider intercropping compatible plants to maximize land use',
        'Prepare your soil 3-4 weeks before sowing for better results'
      ]
    },
    {
      id: 2,
      title: 'Weather Adaptation',
      icon: <FaCloudSun />,
      tips: [
        'Check weather forecasts regularly to plan irrigation',
        'Have contingency plans ready for unexpected weather changes',
        'Use mulching to retain soil moisture during dry periods'
      ]
    },
    {
      id: 3,
      title: 'Using This Platform',
      icon: <FaHandsHelping />,
      tips: [
        'Update your farm profile regularly for better recommendations',
        'Save important schemes and crop information for offline reference',
        'Use the chatbot for quick answers to common farming questions'
      ]
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Help & Resources</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions and learn how to make the most of Digital Krishi Officer
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <FaLightbulb className="text-yellow-500 mr-2" />
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-4">
            {faqs.map((faq) => (
              <motion.div 
                key={faq.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className={`w-full text-left p-4 flex justify-between items-center focus:outline-none ${openFaqId === faq.id ? 'bg-krishi-green-50' : 'bg-white'}`}
                >
                  <span className="font-medium text-gray-800">{faq.question}</span>
                  {openFaqId === faq.id ? (
                    <FaChevronUp className="text-krishi-green-600" />
                  ) : (
                    <FaChevronDown className="text-gray-400" />
                  )}
                </button>
                
                <AnimatePresence>
                  {openFaqId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <FaLightbulb className="text-yellow-500 mr-2" />
            Quick Tips
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickTips.map((section) => (
              <Card 
                key={section.id}
                title={section.title}
                icon={section.icon}
              >
                <ul className="space-y-2">
                  {section.tips.map((tip, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-start"
                    >
                      <span className="text-krishi-green-600 mr-2">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-gray-50 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">About This Project</h3>
          <p className="text-gray-700 mb-4">
            Digital Krishi Officer is a prototype developed as part of a hackathon project. It aims to demonstrate how technology can be leveraged to support farmers with timely information and expert advice.
          </p>
          <p className="text-gray-700">
            This version includes mock data and placeholder interfaces. In a production environment, it would connect to weather APIs, government databases, and expert systems to provide real-time, accurate information.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Help