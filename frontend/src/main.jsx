import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import DirectMessaging from "./DirectMessaging.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DirectMessaging />
  </StrictMode>
);
