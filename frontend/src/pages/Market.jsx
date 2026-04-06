import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import MarketFilters from "../components/MarketFilters";

const Market = () => {
  const [marketData, setMarketData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    searchQuery: "",
    category: "All",
  });

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        setIsLoading(true);

        // ✅ Mock JSON (replace with API later)
        const response = await import("../data/market.json");
        const cropPrices = response.default.cropPrices || [];
        const inputPrices = response.default.inputPrices || [];
        const trendData = response.default.trendData || [];

        // Merge crop info into one object
        const merged = cropPrices.map((crop) => ({
          ...crop,
          inputs: inputPrices,
          trendData, // trendData contains all crops, we will filter in chart
        }));

        setMarketData(merged);
        setFilteredData(merged);
        setIsLoading(false);
      } catch (err) {
        console.error("Error loading market data:", err);
        setError("Failed to load market data. Please try again later.");
        setIsLoading(false);
      }
    };

    fetchMarketData();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);

    let data = [...marketData];

    // Search
    if (newFilters.searchQuery) {
      data = data.filter((crop) =>
        crop.crop.toLowerCase().includes(newFilters.searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (newFilters.category !== "All") {
      data = data.filter((crop) => crop.category === newFilters.category);
    }

    setFilteredData(data);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            🌾 Daily Market Watch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest crop prices, input costs, and market
            trends. Filter by category or search for specific crops.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Find Market Data
            </h3>
            <MarketFilters onFilterChange={handleFilterChange} />
          </div>
        </div>

        {/* Loader / Error */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Loading market data...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-600">
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((crop, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
                whileHover={{ scale: 1.02 }}
              >
                {/* Crop header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {crop.crop}
                  </h3>
                  <span className="flex items-center gap-1 text-lg font-medium">
                    ₹{crop.price}
                    {crop.trend === "up" ? (
                      <ArrowUp className="text-green-600" size={18} />
                    ) : (
                      <ArrowDown className="text-red-600" size={18} />
                    )}
                  </span>
                </div>

                {/* Inputs */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-700 mb-2">
                    Common Inputs
                  </h4>
                  <ul className="space-y-1">
                    {crop.inputs.map((inp, i) => (
                      <li
                        key={i}
                        className="flex justify-between text-sm text-gray-600"
                      >
                        <span>{inp.name}</span>
                        <span>₹{inp.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Trend Graph for current crop only */}
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={crop.trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey={crop.crop} // Only show this crop
                        stroke="#16a34a"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Market;
