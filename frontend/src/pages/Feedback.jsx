import { useState } from 'react';

const FeedbackPortal = () => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [recommendation, setRecommendation] = useState('');
  const [improvement, setImprovement] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRatingClick = (value) => setSelectedRating(value);
  const handleLanguageChange = (e) => setSelectedLanguage(e.target.value);
  const handleFeatureChange = (e) => {
    const value = e.target.value;
    setSelectedFeatures(prev =>
      prev.includes(value) ? prev.filter(f => f !== value) : [...prev, value]
    );
  };
  const handleRecommendationChange = (e) => setRecommendation(e.target.value);
  const handleImprovementChange = (e) => setImprovement(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    const feedbackData = {
      rating: selectedRating,
      language: selectedLanguage,
      features: selectedFeatures,
      recommendation,
      improvement,
      timestamp: new Date().toISOString(),
    };
    const existingFeedback = JSON.parse(localStorage.getItem('appFeedback') || '[]');
    existingFeedback.push(feedbackData);
    localStorage.setItem('appFeedback', JSON.stringify(existingFeedback));
    setShowSuccess(true);
    setSelectedRating(0);
    setSelectedLanguage('');
    setSelectedFeatures([]);
    setRecommendation('');
    setImprovement('');
  };

  const closeSuccess = () => setShowSuccess(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      
      {/* Title */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold text-gray-800">Digital Krishi Officer</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform agriculture with AI-powered insights. Your feedback helps us improve the future of farming technology.
        </p>
      </div>

      {/* Feedback Form */}
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Feedback Portal</h2>
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* User Type */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">I am a:</label>
            <select
              value={selectedLanguage}
              onChange={handleLanguageChange}
              className="w-full p-4 border rounded-xl border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition"
            >
              <option value="">Select your role</option>
              <option value="farmer">Farmer</option>
              <option value="agri-officer">Agricultural Officer</option>
              <option value="extension-worker">Extension Worker</option>
              <option value="researcher">Researcher</option>
              <option value="student">Student</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Experience Rating */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Rate the AI system:</label>
            <div className="flex gap-3 justify-center mt-2">
              {[1,2,3,4,5].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleRatingClick(val)}
                  className={`w-14 h-14 rounded-xl border-2 border-gray-300 flex items-center justify-center text-2xl transition ${
                    selectedRating === val ? 'bg-green-500 text-white' : 'hover:bg-green-100'
                  }`}
                >
                  {["😞","😐","🙂","😊","🤩"][val-1]}
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Valuable Features:</label>
            <div className="space-y-2">
              {[
                { value: 'voice-queries', label: 'Voice-based queries' },
                { value: 'image-analysis', label: 'Crop disease image analysis' },
                { value: 'personalized-advice', label: 'Location-based advice' },
                { value: 'expert-escalation', label: 'Expert escalation system' },
                { value: 'weather-integration', label: 'Weather-based recommendations' },
              ].map(f => (
                <label key={f.value} className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="checkbox"
                    value={f.value}
                    checked={selectedFeatures.includes(f.value)}
                    onChange={handleFeatureChange}
                    className="w-5 h-5"
                  />
                  {f.label}
                </label>
              ))}
            </div>
          </div>

          {/* Improvement Suggestions */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">How can we improve?</label>
            <textarea
              value={improvement}
              onChange={handleImprovementChange}
              rows="4"
              className="w-full p-4 border rounded-xl border-gray-300 focus:ring-2 focus:ring-green-400 focus:outline-none transition resize-none"
            />
          </div>

          {/* Recommendation */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Would you recommend this system?</label>
            <div className="flex gap-4 justify-center mt-2">
              {[
                { value: 'yes', label: 'Yes', emoji: '👍' },
                { value: 'maybe', label: 'Maybe', emoji: '🤔' },
                { value: 'no', label: 'No', emoji: '👎' },
              ].map(opt => (
                <label key={opt.value} className="flex flex-col items-center gap-1 p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition">
                  <input
                    type="radio"
                    name="recommend"
                    value={opt.value}
                    checked={recommendation === opt.value}
                    onChange={handleRecommendationChange}
                    className="mb-1"
                  />
                  <div className="text-2xl">{opt.emoji}</div>
                  <div className="font-medium text-gray-700">{opt.label}</div>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition text-lg shadow-md"
          >
            Submit Feedback
          </button>
        </form>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-10 shadow-xl max-w-md text-center">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Feedback Received!</h3>
            <p className="text-gray-600 mb-6">
              Thank you for sharing your insights. Together, we are improving agriculture technology!
            </p>
            <button
              onClick={closeSuccess}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackPortal;
