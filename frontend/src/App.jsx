import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layout Components
import TopNav from './components/TopNav';
import SideNav from './components/SideNav';

// Pages
import Landing from './landing/Landing';
import Dashboard from './pages/Dashboard';
import AskQuery from './pages/AskQuery';
import CropAdvisory from './pages/CropAdvisory';
import WeatherUpdates from './pages/WeatherUpdates';
import Schemes from './pages/Schemes';
import ExpertContact from './pages/ExpertContact';
import Feedback from './pages/Feedback';
import Help from './pages/Help';
import ResultsPage from './pages/ResultsPage';
import NotFound from './NotFound';
import Market from './pages/Market';
import Profile from './pages/Profile';
import FAQ from './pages/FAQ';

function DashboardLayout({ children }) {
  const [sideNavOpen, setSideNavOpen] = useState(true);
  const [showChatbot, setShowChatbot] = useState(false);

  const toggleSideNav = () => setSideNavOpen(!sideNavOpen);
  const toggleChatbot = () => setShowChatbot(!showChatbot);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <SideNav isOpen={sideNavOpen} toggleSideNav={toggleSideNav} />

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav toggleSideNav={toggleSideNav} toggleChatbot={toggleChatbot} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">{children}</AnimatePresence>
        </main>
      </div>

      {/* Chatbot popup */}
      {showChatbot && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Chatbot</h2>
            <p className="text-gray-600">🤖 Coming soon...</p>
            <button
              onClick={toggleChatbot}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<Landing />} />

      {/* Dashboard pages wrapped in layout */}
      <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
      <Route path="/ask-query" element={<DashboardLayout><AskQuery /></DashboardLayout>} />
      <Route path="/crop-advisory" element={<DashboardLayout><CropAdvisory /></DashboardLayout>} />
      <Route path="/weather-updates" element={<DashboardLayout><WeatherUpdates /></DashboardLayout>} />
      <Route path="/schemes" element={<DashboardLayout><Schemes /></DashboardLayout>} />
      <Route path="/market" element={<DashboardLayout><Market /></DashboardLayout>} />
      <Route path="/expert-contact" element={<DashboardLayout><ExpertContact /></DashboardLayout>} />
      <Route path="/feedback" element={<DashboardLayout><Feedback /></DashboardLayout>} />
      <Route path="/help" element={<DashboardLayout><Help /></DashboardLayout>} />
      <Route path="/results" element={<DashboardLayout><ResultsPage /></DashboardLayout>} />
      <Route path='faq' element={<DashboardLayout><FAQ /></DashboardLayout>} />

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
      <Route path="/profile" element={<Profile />} />

    </Routes>
    
  );
}

export default App;