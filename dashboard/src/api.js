import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3002",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tradeflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getApiError = (error) => error.response?.data?.message || "Something went wrong. Please try again.";

export default api;
