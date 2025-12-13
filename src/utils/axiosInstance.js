import axios from "axios";
import { BASE_URL } from "./apiPath";
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("token");
    const isPublicRoute =
      config.url.endsWith("/login") || config.url.endsWith("/register");
    if (accessToken && !isPublicRoute) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 403) {
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    } else if (error.response.status === 500) {
      console.error("Backend Server Error");
    } else if (error.code === "ECONABORTED") {
      console.error("Request timeout. Please try again later");
    }

    return Promise.reject(error);
  }
);
