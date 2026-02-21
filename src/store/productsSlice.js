import { createSlice } from "@reduxjs/toolkit";

const productsData = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 129.99,
    description: "Premium sound quality with noise cancellation. Features 40-hour battery life, comfortable over-ear design, and built-in microphone for calls.",
    image: "https://m.media-amazon.com/images/I/71V3nAASIdL._AC_SY200_.jpg",
    stock: 10,
    category: "Electronics",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 199.99,
    originalPrice: 249.99,
    description: "Track your fitness and stay connected. Heart rate monitoring, GPS tracking, sleep analysis, and 7-day battery life.",
    image: "https://m.media-amazon.com/images/I/71z4X2bcLHL._AC_SY200_.jpg",
    stock: 5,
    category: "Electronics",
    rating: 4.2,
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    originalPrice: 69.99,
    description: "Water-resistant with USB charging port. Fits 15.6 inch laptops with multiple compartments for organization.",
    image: "https://m.media-amazon.com/images/I/81HvNVpFP3L._AC_SY200_.jpg",
    stock: 20,
    category: "Accessories",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 89.99,
    originalPrice: 119.99,
    description: "RGB backlit with Cherry MX switches. Full aluminum frame, programmable keys, and detachable USB-C cable.",
    image: "https://m.media-amazon.com/images/I/71Xq7LhPafL._AC_SY200_.jpg",
    stock: 15,
    category: "Electronics",
    rating: 4.8,
  },
];

const initialState = {
  products: productsData,
  searchQuery: "",
  filteredProducts: productsData,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase().trim();

      if (query === "") {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter((product) =>
          product.name.toLowerCase().includes(query)
        );
      }
    },
    clearSearch: (state) => {
      state.searchQuery = "";
      state.filteredProducts = state.products;
    },
  },
});

// Selectors
export const selectAllProducts = (state) => state.products.products;
export const selectFilteredProducts = (state) => state.products.filteredProducts;
export const selectSearchQuery = (state) => state.products.searchQuery;
export const selectProductById = (id) => (state) =>
  state.products.products.find((product) => product.id === parseInt(id));

export const { setSearchQuery, clearSearch } = productsSlice.actions;
export default productsSlice.reducer;
