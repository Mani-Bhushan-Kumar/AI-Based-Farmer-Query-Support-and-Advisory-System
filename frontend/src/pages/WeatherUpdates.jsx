import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCloudSun, FaCloudRain, FaWind, FaTemperatureHigh, FaCloudShowersHeavy, FaSun, FaSmog, FaRegSnowflake, FaCrosshairs, FaLightbulb } from 'react-icons/fa';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

// A simple, reusable card component for the forecast
const ForecastCard = ({ children }) => (
  <div className="bg-white rounded-lg shadow-md p-4 h-full">
    {children}
  </div>
);

const WeatherUpdates = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [aiSummary, setAiSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);

  // --- API Configuration ---
  const API_KEY = '55d722a5b44227cb60d10fa40cd309e9'; // Your OpenWeatherMap API Key
  const CURRENT_URL = 'https://api.openweathermap.org/data/2.5/weather';
  const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

  // --- Generates Farming Summary (Simulated AI) ---
  const getFarmingSummary = (weather) => {
    const condition = weather.condition.toLowerCase();
    const temp = weather.temperature;
    const baseAdvice = "It's mid-September, a key transition time from Kharif harvesting to Rabi sowing.";

    if (condition.includes('rain') || condition.includes('thunderstorm')) {
      return `${baseAdvice} The predicted rain could delay harvesting mature Kharif crops like cotton and rice. Ensure fields have proper drainage to prevent waterlogging. It's best to postpone sowing new Rabi crops until the soil is ready.`;
    }
    if (condition.includes('clear') || condition.includes('sun')) {
      if (temp > 32) {
        return `${baseAdvice} Hot, clear weather is perfect for drying and harvesting Kharif crops. However, high temperatures can stress the soil. For Rabi crops like jowar or Bengal gram, ensure pre-sowing irrigation to maintain moisture.`;
      }
      return `${baseAdvice} Excellent, clear conditions are ideal for harvesting remaining Kharif crops. This is a great time to start land preparation and sowing for Rabi crops like maize, chickpeas, and sunflowers.`;
    }
    if (condition.includes('clouds') || condition.includes('haze') || condition.includes('mist')) {
      return `${baseAdvice} Cloudy weather may increase humidity. While it reduces heat stress, closely monitor cotton crops for any signs of boll rot. This weather is generally favorable for preparing land for the upcoming Rabi season.`;
    }
    return "Evaluate soil moisture carefully. If Kharif harvest is complete, begin preparing the land for Rabi season crops like sorghum and pulses.";
  };

  // --- Fetch Weather Data by City Name or Coordinates ---
  const fetchWeather = async (locationData) => {
    if (!locationData) return;
    setLoading(true);
    setError(null);
    setAiSummary('');

    let currentApiUrl = CURRENT_URL;
    let forecastApiUrl = FORECAST_URL;

    if (typeof locationData === 'string') {
      currentApiUrl += `?q=${locationData}&appid=${API_KEY}&units=metric`;
      forecastApiUrl += `?q=${locationData}&appid=${API_KEY}&units=metric`;
    } else if (typeof locationData === 'object' && locationData.lat && locationData.lon) {
      currentApiUrl += `?lat=${locationData.lat}&lon=${locationData.lon}&appid=${API_KEY}&units=metric`;
      forecastApiUrl += `?lat=${locationData.lat}&lon=${locationData.lon}&appid=${API_KEY}&units=metric`;
    } else {
      setError("Invalid location data provided.");
      setLoading(false);
      return;
    }

    try {
      const [currentRes, forecastRes] = await Promise.all([fetch(currentApiUrl), fetch(forecastApiUrl)]);
      if (!currentRes.ok) { const d = await currentRes.json(); throw new Error(d.message); }
      if (!forecastRes.ok) { const d = await forecastRes.json(); throw new Error(d.message); }

      const current = await currentRes.json();
      const forecast = await forecastRes.json();

      const processedWeather = {
        location: `${current.name}, ${current.sys.country}`,
        date: new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        temperature: Math.round(current.main.temp),
        condition: current.weather[0].main,
        humidity: current.main.humidity,
        windSpeed: current.wind.speed,
        rainfall: current.rain ? current.rain['1h'] || 0 : 0,
        icon: getWeatherIcon(current.weather[0].main)
      };
      setWeatherData(processedWeather);

      const dailyForecast = forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecastData(dailyForecast.map(f => ({
        day: new Date(f.dt * 1000).toLocaleDateString('en-IN', { weekday: 'short' }),
        temperature: Math.round(f.main.temp),
        condition: f.weather[0].main,
        rainfall: f.rain ? f.rain['3h'] || 0 : 0,
        icon: getWeatherIcon(f.weather[0].main)
      })));

      // Simulate AI summary generation
      setSummaryLoading(true);
      setTimeout(() => {
        setAiSummary(getFarmingSummary(processedWeather));
        setSummaryLoading(false);
      }, 1200);

    } catch (err) {
      console.error('Error fetching weather:', err);
      setError(`Failed to fetch weather data. Please check the city name and try again.`);
      setWeatherData(null);
      setForecastData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Vadlamudi');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city);
    setCity('');
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => { fetchWeather({ lat: position.coords.latitude, lon: position.coords.longitude }); },
        (err) => { setError('Unable to retrieve location. Please enable location services.'); console.error(err); setLoading(false); }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  const getWeatherIcon = (condition) => {
    const iconClass = "text-5xl";
    switch (condition.toLowerCase()) {
      case 'clear': return <FaSun className={`${iconClass} text-yellow-500`} />;
      case 'clouds': return <FaCloudSun className={`${iconClass} text-gray-400`} />;
      case 'rain': return <FaCloudRain className={`${iconClass} text-blue-500`} />;
      case 'drizzle': return <FaCloudShowersHeavy className={`${iconClass} text-blue-400`} />;
      case 'thunderstorm': return <FaCloudShowersHeavy className={`${iconClass} text-gray-700`} />;
      case 'snow': return <FaRegSnowflake className={`${iconClass} text-cyan-300`} />;
      case 'mist': case 'haze': case 'fog': return <FaSmog className={`${iconClass} text-gray-500`} />;
      default: return <FaCloudSun className={`${iconClass} text-gray-400`} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Weather Updates</h1>
          <p className="text-gray-600 mb-6">Enter a city for the latest weather and farming advisory.</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-8">
            <TextField label="Enter City Name" variant="outlined" value={city} onChange={(e) => setCity(e.target.value)} required fullWidth sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' }, maxWidth: { sm: '320px' } }} />
            <Button variant="contained" type="submit" size="large" sx={{ borderRadius: '8px', padding: '14px 24px' }}>Search</Button>
            <Button variant="outlined" onClick={handleGetCurrentLocation} size="large" title="Use my current location" sx={{ borderRadius: '8px', padding: '14px 16px', minWidth: 'auto' }}>
              <FaCrosshairs />
            </Button>
          </form>
        </motion.div>

        <AnimatePresence>
          {loading ? (
            <motion.div key="loader" className="flex justify-center items-center h-64"><CircularProgress size={50} /></motion.div>
          ) : error ? (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center bg-red-100 text-red-700 p-4 rounded-lg"><p>{error}</p></motion.div>
          ) : weatherData && (
            <motion.div key="weather-data" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="bg-gradient-to-br from-blue-500 to-green-600 rounded-xl shadow-lg text-white p-6 mb-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                  <div>
                    <h2 className="text-3xl font-bold">{weatherData.location}</h2>
                    <p className="text-white text-opacity-90">{weatherData.date}</p>
                  </div>
                  <div className="flex items-center mt-4 sm:mt-0">
                    <div className="mr-4">{weatherData.icon}</div>
                    <div>
                      <div className="text-5xl font-bold">{weatherData.temperature}°C</div>
                      <div className="text-lg">{weatherData.condition}</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="bg-white bg-opacity-25 rounded-lg p-3"><p className="text-sm">Humidity</p><p className="text-xl font-semibold">{weatherData.humidity}%</p></div>
                  <div className="bg-white bg-opacity-25 rounded-lg p-3"><p className="text-sm">Wind Speed</p><p className="text-xl font-semibold">{weatherData.windSpeed} km/h</p></div>
                  <div className="bg-white bg-opacity-25 rounded-lg p-3"><p className="text-sm">Rainfall (1h)</p><p className="text-xl font-semibold">{weatherData.rainfall} mm</p></div>
                </div>
              </div>

              {/* AI Summary Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <div className="flex items-center mb-3">
                  <FaLightbulb className="text-2xl text-yellow-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">AI Farming Advisory</h3>
                </div>
                {summaryLoading ? (
                  <div className="flex items-center text-gray-500">
                    <CircularProgress size={20} className="mr-3" />
                    <span>Generating recommendations...</span>
                  </div>
                ) : (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gray-700 leading-relaxed">
                    {aiSummary}
                  </motion.p>
                )}
              </div>

              {forecastData.length > 0 && (
                <>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {forecastData.map((day, idx) => (
                      <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.1 }}>
                        <ForecastCard>
                          <div className="text-center flex flex-col items-center justify-between h-full">
                            <h4 className="font-semibold text-lg text-gray-700">{day.day}</h4>
                            <div className="my-3">{day.icon}</div>
                            <p className="text-2xl font-bold text-gray-800">{day.temperature}°C</p>
                            <p className="text-gray-600 text-sm">{day.condition}</p>
                          </div>
                        </ForecastCard>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WeatherUpdates;

