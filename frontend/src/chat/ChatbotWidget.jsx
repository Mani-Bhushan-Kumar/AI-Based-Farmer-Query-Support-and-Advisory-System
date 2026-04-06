// src/ChatbotWidget.js

import React, { useState } from 'react';
import './ChatbotWidget.css'; // We will create this file for styling

function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    // The URL of your Next.js chatbot app
    const chatbotUrl = "http://localhost:3000";

    return (
        <div className="chatbot-widget">
            {/* The chat window that shows when 'isOpen' is true */}
            {isOpen && (
                <div className="chat-window">
                    <iframe
                        src={chatbotUrl}
                        title="Chatbot"
                        width="100%"
                        height="100%"
                        frameBorder="0" 
                    />
                </div>
            )}

            {/* The button to open and close the chat */}
            <button onClick={toggleChat} className="chat-toggle-button">
                {isOpen ? 'Close' : '🤖 Chat'}
            </button>
        </div>
    );
}

export default ChatbotWidget;