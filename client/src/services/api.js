// This file creates one central Axios instance for our whole app.
// Instead of writing the full backend URL in every component,
// we just import "api" and call api.get("/blogs") etc.

import axios from "axios";

const api = axios.create({
  // In development, our backend runs on port 5000
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
