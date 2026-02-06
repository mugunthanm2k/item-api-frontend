// Form validation schema - updated to match backend constraints
export const itemSchema = {
  name: (value) => {
    if (!value.trim()) return "Name is required";
    if (value.length < 2 || value.length > 50) return "Name must be between 2 and 50 characters";
    return "";
  },
  description: (value) => {
    if (!value.trim()) return "Description is required";
    if (value.length < 10 || value.length > 500) return "Description must be between 10 to 500 characters";
    return "";
  },
  price: (value) => {
    if (!value.trim()) return "Price is required";
    if (isNaN(value) || parseFloat(value) <= 0) return "Price must be > 0";
    return "";
  }
};

// Initial form data
export const initialFormData = {
  name: "",
  description: "",
  price: "",
  category: ""
};

// Categories
export const categories = ["Mobile", "Electronics", "Clothing", "Books", "Home", "Other", "Toys"];