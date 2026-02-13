import { create } from "zustand";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const useCartStore = create((set, get) => ({
  cart: null,
  isLoading: false,
  error: null,

  // Fetch cart
  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        set({
          cart: { items: [], totalPrice: 0, totalItems: 0 },
          isLoading: false,
        });
        return;
      }
      const response = await axios.get(`${API_BASE_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ cart: response.data.data, isLoading: false });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to fetch cart",
        isLoading: false,
      });
    }
  },

  // Add to cart
  addToCart: async (productId, quantity) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/cart/add`,
        { productId, quantity },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      set({ cart: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to add to cart",
        isLoading: false,
      });
      return false;
    }
  },

  // Update cart item
  updateCartItem: async (productId, quantity) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}/cart/${productId}`,
        { quantity },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      set({ cart: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to update cart",
        isLoading: false,
      });
      return false;
    }
  },

  // Remove from cart
  removeFromCart: async (productId) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(`${API_BASE_URL}/cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ cart: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to remove from cart",
        isLoading: false,
      });
      return false;
    }
  },

  // Clear cart
  clearCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(`${API_BASE_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ cart: response.data.data, isLoading: false });
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to clear cart",
        isLoading: false,
      });
    }
  },
}));
