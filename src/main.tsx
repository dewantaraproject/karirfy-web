import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import {
  triggerGuardedChunkReload,
  WorkstationErrorBoundary,
} from "./components/layout/WorkstationErrorBoundary";

window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  triggerGuardedChunkReload();
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WorkstationErrorBoundary>
      <App />
    </WorkstationErrorBoundary>
  </React.StrictMode>,
);
