import React from 'react'
import '../chat/ChatbotWidget.css' // reuse your popup styles

const AskQuery = () => {
  // your Next.js chatbot app URL
  const chatbotUrl = 'http://localhost:3000' // adjust if needed

  return (
    <div className="ask-query-page container mx-auto px-4 py-8 h-[calc(100vh-50px)] flex flex-col">
      <h2 className="text-3xl font-bold mb-4">Digital Krishi Officer</h2>
      <p className="mb-6 text-lg">
        Chat directly with your Digital Krishi Officer below:
      </p>

      {/* Full-width chat */}
      <div className="chat-window w-full rounded-lg shadow-lg overflow-hidden h-[80vh]">
        <iframe
          src={chatbotUrl}
          title="Digital Krishi Officer Chatbot"
          width="100%"
          height="100%"
          frameBorder="0"
        />
      </div>
    </div>
  )
}

export default AskQuery
