import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import "@fontsource/pacifico/400.css";
import "./index.css";
import App from "./App.jsx";

hydrateRoot(document.getElementById("root"),
  <StrictMode>
    <App />
  </StrictMode>
);
