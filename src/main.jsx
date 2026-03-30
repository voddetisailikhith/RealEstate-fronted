import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";   // ← this is fine, but also make sure App.jsx imports PropertySlides.css

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);