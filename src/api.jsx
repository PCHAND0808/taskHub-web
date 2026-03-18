import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000"
});

// 🔐 Interceptor for DELETE
api.interceptors.request.use((config) => {
  if (config.method === "delete") {
    config.headers["x-admin-auth"] = "true";
  }
  return config;
});

export default api;