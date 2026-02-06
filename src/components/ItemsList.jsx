import ItemCard from "./ItemCard";

export default function ItemsList({
  items,
  filteredItems,
  loading,
  searchValue,
  clearSearch,
  searchType
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 h-full">
      <div className="flex justify-between items-center mb-6 pb-3 border-b">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Items</h2>
          <p className="text-sm text-gray-600">
            {searchValue && searchType === "id" ? 
              `Found ${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''} by ID` : 
              searchValue ? 
                `Found ${filteredItems.length} of ${items.length} items` : 
                `Total: ${items.length} items`
            }
          </p>
        </div>
      </div>
      
      {loading && searchType === "id" && searchValue ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-500">Searching for item ID: {searchValue}</p>
        </div>
      ) : loading && items.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading items...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-4xl mb-4 text-gray-300">
            {searchValue ? "🔍" : "📦"}
          </div>
          <p className="text-gray-500">
            {searchValue ? 
              (searchType === "id" 
                ? `No item found with ID: ${searchValue}`
                : "No items found matching your search") 
              : "No items found"}
          </p>
          {searchValue && (
            <button
              onClick={clearSearch}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear search to see all items
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}