import { useState, useEffect } from "react";
import { getItems, getItemById } from "./services/api";
import Swal from "sweetalert2";
import ItemForm from "./components/ItemForm";
import SearchSection from "./components/SearchSection";
import ItemsList from "./components/ItemsList";
import "./App.css";

export default function App() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchType, setSearchType] = useState("name");

  // Fetch all items on load
  useEffect(() => {
    fetchAllItems();
  }, []);

  // Search function for ID search
  const searchItemById = async (id) => {
    setLoading(true);
    try {
      const item = await getItemById(id);
      if (item && Object.keys(item).length > 0) {
        setFilteredItems([item]);
      } else {
        setFilteredItems([]);
      }
    } catch (error) {
      console.error("Error fetching item by ID:", error);
      setFilteredItems([]);
      showAlert("Error", `Item with ID ${id} not found`, "error");
    } finally {
      setLoading(false);
    }
  };

  // Update filtered items when items or search changes
  useEffect(() => {
    if (searchValue.trim() === "") {
      setFilteredItems(items);
      return;
    }

    if (searchType === "id") {
      // Trigger API call for ID search
      if (searchValue.trim() !== "") {
        searchItemById(searchValue.trim());
      }
    } else {
      // Local search by name
      const filtered = items.filter(item => 
        item.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [items, searchValue, searchType]);

  // Show alerts
  const showAlert = (title, message, type = 'success') => {
    Swal.fire({
      title,
      text: message,
      icon: type,
      confirmButtonColor: type === 'success' ? '#10B981' : '#EF4444',
      confirmButtonText: 'OK',
    });
  };

  // Fetch all items
  const fetchAllItems = async () => {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(data);
      setFilteredItems(data);
    } catch (error) {
      console.error("Error fetching items:", error);
      showAlert("Error", "Failed to load items", "error");
    } finally {
      setLoading(false);
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchValue("");
    setFilteredItems(items);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Item Management System</h1>
          <p className="text-gray-600 mt-2">Create and search items</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Form & Search */}
          <div>
            <ItemForm 
              onItemCreated={fetchAllItems}
              showAlert={showAlert}
              loading={loading}
              setLoading={setLoading}
            />
            
            <SearchSection 
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              searchType={searchType}
              setSearchType={setSearchType}
              clearSearch={clearSearch}
              filteredItems={filteredItems}
              loading={loading}
            />
          </div>

          {/* Right Column - Items List */}
          <div>
            <ItemsList 
              items={items}
              filteredItems={filteredItems}
              loading={loading}
              searchValue={searchValue}
              clearSearch={clearSearch}
              searchType={searchType}
            />
          </div>
        </div>
      </div>
    </div>
  );
}