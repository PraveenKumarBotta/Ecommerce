import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5155/api",
});

// 🔥 THIS IS THE IMPORTANT PART
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;