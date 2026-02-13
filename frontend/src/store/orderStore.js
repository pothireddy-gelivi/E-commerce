import { create } from "zustand";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const useOrderStore = create((set) => ({
  orders: [],
  currentOrder: null,
  isLoading: false,
  error: null,

  // Create order
  createOrder: async (shippingAddress, paymentMethod) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/orders`,
        { shippingAddress, paymentMethod },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      set({ currentOrder: response.data.data, isLoading: false });
      return response.data.data;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to create order",
        isLoading: false,
      });
      return null;
    }
  },

  // Fetch user orders
  fetchOrders: async (page = 1) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_BASE_URL}/orders?page=${page}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ orders: response.data.data.orders, isLoading: false });
      return response.data.data;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to fetch orders",
        isLoading: false,
      });
      return null;
    }
  },

  // Get single order
  getOrder: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_BASE_URL}/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ currentOrder: response.data.data, isLoading: false });
      return response.data.data;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to fetch order",
        isLoading: false,
      });
      return null;
    }
  },

  // Process payment
  processPayment: async (orderId, cardNumber, expiryDate, cvv) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_BASE_URL}/orders/${orderId}/payment`,
        { cardNumber, expiryDate, cvv },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      set({ currentOrder: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Payment failed",
        isLoading: false,
      });
      return false;
    }
  },

  // Cancel order
  cancelOrder: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}/orders/${id}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      set({ currentOrder: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Failed to cancel order",
        isLoading: false,
      });
      return false;
    }
  },
}));
