import { create } from "zustand";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  // Check if user is already logged in
  checkAuth: async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        set({ user: response.data.data, token });
      } catch (err) {
        localStorage.removeItem("token");
        set({ user: null, token: null });
      }
    }
  },

  // Register
  register: async (name, email, password, phone) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, {
        name,
        email,
        password,
        phone,
      });
      const { user, token } = response.data.data;
      localStorage.setItem("token", token);
      set({ user, token, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Registration failed",
        isLoading: false,
      });
      return false;
    }
  },

  // Login
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password,
      });
      const { user, token } = response.data.data;
      localStorage.setItem("token", token);
      set({ user, token, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Login failed",
        isLoading: false,
      });
      return false;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null, error: null });
  },

  // Update profile
  updateProfile: async (updates) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_BASE_URL}/auth/profile`,
        updates,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      set({ user: response.data.data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Update failed",
        isLoading: false,
      });
      return false;
    }
  },
}));
