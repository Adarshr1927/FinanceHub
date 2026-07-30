// This is the entry point of our React application
// It renders the <App /> component inside the #root div in index.html

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// Global styles (must be imported once, at the top level)
import "./css/theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter enables client side routing using React Router DOM */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
