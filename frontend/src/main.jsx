import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import NotFound from './NotFound'; // make sure this exists
import './index.css';
import ChatbotWidget from './chat/ChatbotWidget';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<App />} /> {/* all your app routes */}
      </Routes>
       <ChatbotWidget />
    </BrowserRouter>
  </React.StrictMode>
);
