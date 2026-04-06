export default function SearchFilterss({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onClearFilters,
}) {
  const categories = ["All Categories", "Pest Control", "Crop Management", "Market Prices"];

  return (
    <div className="flex flex-col md:flex-row gap-3 items-center">
      <input
        type="text"
        placeholder="Search questions..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 flex-1"
      />

      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={selectedStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2"
      >
        <option value="all">All</option>
        <option value="solved">Solved</option>
        <option value="unsolved">Unsolved</option>
      </select>

      <button
        onClick={onClearFilters}
        className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >
        Clear
      </button>
    </div>
  );
}
