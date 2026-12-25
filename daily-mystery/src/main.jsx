import React from "react";
import { createRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import App from "./App.jsx";
import "./styles.css";
inject(); // free Vercel Web Analytics: real visitor counts for your resume
createRoot(document.getElementById("root")).render(<App />);
