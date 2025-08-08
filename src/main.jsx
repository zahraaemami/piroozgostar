import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StodioRentalProvider } from "./context/StodioRentalContext";
import App from "./App";
import { Toaster } from "react-hot-toast";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

createRoot(rootElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <StodioRentalProvider>
        <App />
        <Toaster position="top-right" reverseOrder={false} />
      </StodioRentalProvider>
    </BrowserRouter>
  </React.StrictMode>
);
