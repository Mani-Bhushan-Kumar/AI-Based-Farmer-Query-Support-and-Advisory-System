import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMicrophone, FaCamera } from 'react-icons/fa';
import ContinuousImageScroll from './ContinuousImageScroll';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [weather, setWeather] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentSearches, setRecentSearches] = useState([]);
  const [aiResponses, setAiResponses] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [season, setSeason] = useState('');

  // Suggested Queries
  const suggestedQueries = {
    Banana: ['Best fertilizer for banana', 'Leaf spot prevention', 'Banana irrigation schedule', 'Common banana pests'],
    Rice: ['Rice sowing date', 'Fertilizer for rice', 'Pest control in rice', 'Rice harvesting time'],
    Vegetables: ['Vegetable crop rotation', 'Organic pesticide', 'Watering schedule', 'Fertilizer for tomatoes'],
    Coconut: ['Coconut disease management', 'Fertilizer tips', 'Irrigation for coconut', 'Pest control in coconut'],
  };

  // Dummy data
  const cropPrices = [{ crop: 'Banana', price: '₹45/kg' }, { crop: 'Rice', price: '₹32/kg' }, { crop: 'Vegetables', price: '₹20/kg' }];
  const inputPrices = [{ name: 'Urea', price: '₹350/50kg' }, { name: 'DAP', price: '₹1200/50kg' }];
  const cropCalendar = [{ activity: 'Planting Banana', date: '15 Sep' }, { activity: 'Fertilizer Application (Rice)', date: '18 Sep' }, { activity: 'Harvest Vegetables', date: '25 Sep' }];
  const topQueries = ['Which pesticide for leaf spot in banana?', 'Best irrigation schedule for rice?', 'How to prevent pest attack in coconut trees?'];
  const schemes = [
    { title: 'Kerala Crop Insurance', description: 'നിങ്ങളുടെ വിളകള്‍ക്ക് ഇന്‍ഷുറന്‍സ് ആനുകൂല്യം ലഭിക്കൂ', link: '#' },
    { title: 'Subsidy for Fertilizers', description: 'സര്‍ക്കാർ ഉപാധികള്‍ പ്രകാരം സബ്സിഡി ലഭിക്കും', link: '#' },
  ];

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "55d722a5b44227cb60d10fa40cd309e9";

  // Determine season
  useEffect(() => {
    const month = new Date().getMonth() + 1;
    if ([12, 1, 2].includes(month)) setSeason('Winter');
    else if ([3, 4, 5].includes(month)) setSeason('Summer');
    else if ([6, 7, 8].includes(month)) setSeason('Monsoon');
    else setSeason('Autumn');
  }, []);

  // Fetch weather
  useEffect(() => {
    const fetchWeather = async (lat, lon) => {
      try {
        const res = await fetch(`${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        const data = await res.json();
        if (data.cod === 200) {
          setWeather(data);
          const condition = data.weather?.[0]?.main;
          const newAlerts = [];
          if (condition === 'Rain' || condition === 'Drizzle') newAlerts.push('🌧️ Rain expected today.');
          if (condition === 'Thunderstorm') newAlerts.push('⚡ Thunderstorm alert.');
          if (data.main?.temp >= 30) newAlerts.push(`🔥 High temp: ${data.main.temp}°C.`);
          if (data.main?.temp <= 5) newAlerts.push(`🥶 Low temp: ${data.main.temp}°C.`);
          if (!newAlerts.length) newAlerts.push('✅ Weather is normal.');
          setAlerts(newAlerts);
        } else setAlerts([`⚠️ Could not fetch weather.`]);
      } catch {
        setAlerts(['⚠️ Error fetching weather.']);
      } finally {
        setLoading(false);
      }
    };

    if (navigator.geolocation) navigator.geolocation.getCurrentPosition(pos => fetchWeather(pos.coords.latitude, pos.coords.longitude));
    else setLoading(false);
  }, []);

  // Handlers
  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setRecentSearches([searchQuery.trim(), ...recentSearches.slice(0, 4)]);
    setAiResponses([`🤖 AI Response: Advice for "${searchQuery}" regarding ${selectedCrop || 'your crop'} in ${season} season.`]);
    setSearchQuery('');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">

      {/* Weather */}
      <motion.div className="bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-2xl shadow-xl p-6 text-center"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-3xl font-bold mb-2">🌤️ Current Weather</h2>
        {loading ? <p>Loading...</p> : weather ? <p className="text-lg">{weather.weather[0].description}, {weather.main.temp}°C in {weather.name}</p> : <p>{alerts[0]}</p>}
      </motion.div>

      {/* Image Scroll */}
      <ContinuousImageScroll />

      {/* Search + AI */}
      <motion.div className="grid md:grid-cols-2 gap-6">
        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-2xl font-semibold mb-4">🔍 Ask a Question</h2>
          <select value={selectedCrop} onChange={e => setSelectedCrop(e.target.value)} className="border p-2 rounded mb-4 w-full focus:ring-2 focus:ring-green-400">
            <option value="">Select Crop</option>
            <option>Banana</option>
            <option>Rice</option>
            <option>Vegetables</option>
            <option>Coconut</option>
          </select>
          <input type="text" placeholder="Type your query" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            className="w-full border border-gray-300 rounded p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"/>

          {/* Suggested Queries */}
          {selectedCrop && suggestedQueries[selectedCrop] && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">💡 Suggestions for {selectedCrop}</h3>
              <div className="flex flex-wrap gap-2">
                {suggestedQueries[selectedCrop].map((q,i) => (
                  <button key={i} onClick={() => setSearchQuery(q)} className="bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 text-sm">{q}</button>
                ))}
              </div>
            </div>
          )}

          <div className="flex space-x-3 mb-4">
            <button onClick={handleSearch} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex-1">Search</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex-1 flex items-center justify-center"><FaCamera className="mr-2"/>Photo</button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex-1 flex items-center justify-center"><FaMicrophone className="mr-2"/>Voice</button>
          </div>

          {/* Recent Searches */}
          <div>
            <h3 className="text-xl font-semibold mb-2">📜 Recent Searches</h3>
            {recentSearches.length ? <ul className="list-disc list-inside text-gray-700">{recentSearches.map((s,i)=><li key={i}>{s}</li>)}</ul> : <p className="text-gray-500">No recent searches.</p>}
          </div>
        </div>

        {/* Alerts Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-2xl font-semibold mb-4">⚠️ Alerts</h2>
          {alerts.map((a,i) => <div key={i} className="bg-yellow-100 text-yellow-900 p-4 rounded-xl mb-2 shadow">{a}</div>)}
        </div>
      </motion.div>

      {/* AI Advisory */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">💬 AI Advisory</h2>
        {aiResponses.length ? aiResponses.map((r,i)=><div key={i} className="bg-green-50 p-4 rounded-xl mb-2 shadow">{r}</div>) : <p className="text-gray-500">Ask a question to get advice.</p>}
      </motion.div>

      {/* Tips / News */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">📰 Tips & News</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          {weather ? <li>🌱 Weather updates applied. Follow crop care tips.</li> : <li>🌱 General crop care tips available.</li>}
        </ul>
      </motion.div>

      {/* Market Watch */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">💹 Daily Market Watch</h2>
        <div className="flex gap-6">
          <div className="flex-1">
            <h3 className="font-semibold mb-2">Crop Prices</h3>
            <ul className="list-disc list-inside">{cropPrices.map((c,i)=><li key={i}>{c.crop}: {c.price}</li>)}</ul>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-2">Input Prices</h3>
            <ul className="list-disc list-inside">{inputPrices.map((i,i2)=><li key={i2}>{i.name}: {i.price}</li>)}</ul>
          </div>
        </div>
      </motion.div>

      {/* Crop Calendar */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">📅 Crop Calendar</h2>
        <ul className="list-disc list-inside">{cropCalendar.map((item,i)=><li key={i}>{item.activity} - {item.date}</li>)}</ul>
      </motion.div>

      {/* Top Queries */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">🔝 Top Queries</h2>
        <ul className="list-disc list-inside">{topQueries.map((q,i)=><li key={i}>{q}</li>)}</ul>
      </motion.div>

      {/* Schemes */}
      <motion.div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-semibold mb-4">🏛️ Schemes</h2>
        <ul className="space-y-2">
          {schemes.map((s,i) => <li key={i} className="bg-green-50 p-4 rounded-xl shadow hover:bg-green-100 transition">{s.title}: {s.description} <a href={s.link} className="text-blue-600 hover:underline ml-2">View More</a></li>)}
        </ul>
      </motion.div>

    </div>
  );
};

export default Dashboard;
