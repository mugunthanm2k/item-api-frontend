export default function ItemCard({ item }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-800">{item.name}</h3>
          <p className="text-sm text-gray-600">ID: {item.id}</p>
        </div>
        <span className="font-bold text-green-600">
          ${parseFloat(item.price).toFixed(2)}
        </span>
      </div>
      
      <p className="text-gray-700 text-sm mb-2">{item.description}</p>
      
      <div className="flex justify-between items-center">
        {item.category && (
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
            {item.category}
          </span>
        )}
      </div>
    </div>
  );
}