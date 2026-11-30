import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { WorkstationErrorBoundary } from "./components/layout/WorkstationErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <WorkstationErrorBoundary>
      <App />
    </WorkstationErrorBoundary>
  </React.StrictMode>,
);
