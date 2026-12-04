import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReconMethodology } from "./pages/ReconMethodology";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReconMethodology />
  </StrictMode>,
);
