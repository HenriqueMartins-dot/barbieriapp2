import axios from "axios";

const envApiUrl = process.env.NEXT_PUBLIC_API_URL || "";
const envIsLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(envApiUrl);

export const API_BASE_URL = typeof window !== "undefined"
  ? envApiUrl && !envIsLocalhost
    ? envApiUrl
    : `${window.location.protocol}//${window.location.hostname}:3001`
  : envApiUrl || "http://localhost:3001";

export function getAuthHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

if (typeof window !== "undefined") {
  axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}
