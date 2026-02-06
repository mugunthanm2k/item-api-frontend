export default function SearchSection({
  searchValue,
  setSearchValue,
  searchType,
  setSearchType,
  clearSearch,
  filteredItems,
  loading
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 mt-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Search Items</h2>
      
      

      {/* Search Input */}
      <div className="flex gap-2">
        <input
          type={searchType === "id" ? "number" : "text"}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder={
            searchType === "id" 
              ? "Enter item ID (e.g., 1)" 
              : "Enter item name"
          }
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          min={searchType === "id" ? "1" : undefined}
        />
        <button
          onClick={clearSearch}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50"
        >
          Clear
        </button>
      </div>
      
      <p className="text-sm text-gray-500 mt-2">
        {loading && searchType === "id" ? (
          "Searching by ID..."
        ) : searchValue ? (
          searchType === "id" 
            ? `Searching by ID: "${searchValue}" (${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''} found)`
            : `Searching by name: "${searchValue}" (${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''} found)`
        ) : (
          `Type to search items by ${searchType === "id" ? "ID" : "name"}`
        )}
      </p>
      {/* Search Type Buttons */}
      <div className="flex mb-4 justify-between">
        <button
          onClick={() => {
            setSearchType("name");
            setSearchValue("");
          }}
          className={`flex-1 py-2 px-2 font-medium rounded-l-md ${
            searchType === "name" 
              ? "bg-blue-600 text-white" 
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          By Name
        </button>
        <button
          onClick={() => {
            setSearchType("id");
            setSearchValue("");
          }}
          className={`flex-1 py-2 px-2 font-medium rounded-r-md ${
            searchType === "id" 
              ? "bg-blue-600 text-white" 
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          By ID
        </button>
      </div>
    </div>
  );
}