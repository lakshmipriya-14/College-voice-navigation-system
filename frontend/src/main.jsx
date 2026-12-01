import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";
import { ImsProvider } from "./context/ImsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ImsProvider>
      <App />
    </ImsProvider>
  </StrictMode>
);
