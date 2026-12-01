// This file creates one central Axios instance for our whole app.
// Instead of writing the full backend URL in every component,
// we just import "api" and call api.get("/blogs") etc.

import axios from "axios";

const rawApiUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const api = axios.create({
  // Uses VITE_API_URL in production (e.g. Render URL) and falls back to localhost in development
  baseURL: rawApiUrl.endsWith("/api") ? rawApiUrl : `${rawApiUrl}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
