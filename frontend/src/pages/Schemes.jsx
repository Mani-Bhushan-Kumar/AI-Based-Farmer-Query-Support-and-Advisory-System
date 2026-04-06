import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SchemeTable from '../components/SchemeTable'

const Schemes = () => {
  const [schemes, setSchemes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [botVisible, setBotVisible] = useState(false)
  const [botLoading, setBotLoading] = useState(false) // new state

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setIsLoading(true)
        const response = await import('../data/schemes.json')
        setSchemes(response.default || [])
        setIsLoading(false)
      } catch (err) {
        console.error(err)
        setError('Failed to load schemes data.')
        setIsLoading(false)
      }
    }
    fetchSchemes()
  }, [])

  const openBot = async () => {
    setBotVisible(true)
    setBotLoading(true)

    if (!document.getElementById('bp-webchat')) {
      try {
        // 1️⃣ Load Botpress inject script
        await new Promise((resolve, reject) => {
          const bpScript = document.createElement('script')
          bpScript.src = 'https://cdn.botpress.cloud/webchat/v3.3/inject.js'
          bpScript.async = true
          bpScript.id = 'bp-webchat'
          bpScript.onload = resolve
          bpScript.onerror = reject
          document.body.appendChild(bpScript)
        })

        // 2️⃣ Load bot configuration script
        await new Promise((resolve, reject) => {
          const configScript = document.createElement('script')
          configScript.src = 'https://files.bpcontent.cloud/2025/09/13/03/20250913034950-JYX9HQEB.js'
          configScript.defer = true
          configScript.onload = resolve
          configScript.onerror = reject
          document.body.appendChild(configScript)
        })

        // 3️⃣ Initialize bot
        if (window.botpressWebChat && window.botpressWebChat.init) {
          window.botpressWebChat.init({
            host: 'https://cdn.botpress.cloud/webchat/v3.3',
            botId: 'default',
            position: 'left',
            showConversationsButton: false,
            enableReset: true
          })
        }
      } catch (err) {
        console.error('Failed to load bot:', err)
      }
    } else {
      // If bot already loaded, just open it
      window.botpressWebChat?.open()
    }

    setBotLoading(false)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Government Schemes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore various government schemes and subsidies available for farmers
          </p>
        </div>

        {isLoading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <SchemeTable schemes={schemes} />
        )}
      </motion.div>

      {/* Bot toggle button */}
      {!botVisible && (
        <button
          onClick={openBot}
          className="fixed bottom-8 left-8 bg-krishi-green-600 text-white p-4 rounded-full shadow-lg hover:bg-krishi-green-700 z-50"
        >
          🤖 Chat with Krishi Mitra
        </button>
      )}

      {/* Optional loading indicator */}
      {botVisible && botLoading && (
        <div className="fixed bottom-8 left-8 bg-white p-3 rounded shadow-lg z-50">
          Loading chat...
        </div>
      )}
    </div>
  )
}

export default Schemes
