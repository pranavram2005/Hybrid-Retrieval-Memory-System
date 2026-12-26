import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/semanticai.css";
import "./styles/analytics.css";
import "./styles/heysemantic.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
