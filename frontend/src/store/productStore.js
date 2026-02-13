import { create } from "zustand";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const useProductStore = create((set) => ({
  products: [],
  currentProduct: null,
  isLoading: false,
  error: null,

  // Fetch all products
  fetchProducts: async (page = 1, limit = 12, category = "", sort = "") => {
    set({ isLoading: true, error: null });
    try {
      let url = `${API_BASE_URL}/products?page=${page}&limit=${limit}`;
      if (category) url += `&category=${category}`;
      if (sort) url += `&sort=${sort}`;

      const response = await axios.get(url);
      set({ products: response.data.data.products, isLoading: false });
      return response.data.data;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to fetch products",
        isLoading: false,
      });
      return null;
    }
  },

  // Get single product
  getProduct: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${id}`);
      set({ currentProduct: response.data.data, isLoading: false });
      return response.data.data;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to fetch product",
        isLoading: false,
      });
      return null;
    }
  },

  // Add review
  addReview: async (productId, rating, comment) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/products/${productId}/review`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      set({ currentProduct: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to add review",
        isLoading: false,
      });
      return false;
    }
  },
}));
