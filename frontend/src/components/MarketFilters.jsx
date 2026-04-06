import { useState } from "react";

const MarketFilters = ({ onFilterChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    onFilterChange({ searchQuery: e.target.value, category });
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    onFilterChange({ searchQuery, category: e.target.value });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Search Box */}
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search crop (e.g., Wheat, Rice, Cotton)"
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
        />
      </div>

      {/* Category Dropdown */}
      <div>
        <select
          value={category}
          onChange={handleCategoryChange}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Cereal">Cereals</option>
          <option value="Pulse">Pulses</option>
          <option value="Vegetable">Vegetables</option>
          <option value="Fruit">Fruits</option>
          <option value="Oilseed">Oilseeds</option>
          <option value="CashCrop">Cash Crops</option>
        </select>
      </div>
    </div>
  );
};

export default MarketFilters;
