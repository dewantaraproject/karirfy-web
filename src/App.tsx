import React, { Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { KarirfyDataProvider } from "./contexts/KarirfyDataContext";
import { LoginPage } from "./components/auth/LoginPage";
import { lazyWithRetry } from "./components/layout/WorkstationErrorBoundary";

const WebShell = lazyWithRetry(() =>
  import("./components/layout/WebShell").then((m) => ({ default: m.WebShell })),
);

const WorkstationLoading: React.FC = () => (
  <div className="spatial-canvas h-screen w-full flex items-center justify-center">
    <div className="apple-card px-6 py-4 text-xs font-semibold text-[var(--text-secondary)]">
      Menyiapkan Karirfy Workstation...
    </div>
  </div>
);

const ProtectedWorkstation: React.FC = () => {
  const location = useLocation();
  const { authReady, user, isGuest, passwordRecoveryMode } = useAuth();
  if (!authReady) {
    return <WorkstationLoading />;
  }
  if (passwordRecoveryMode) {
    return <Navigate to="/login" replace />;
  }
  if (!user && !isGuest) {
    const target = `${location.pathname}${location.search}`;
    const loginPath =
      target && target !== "/dashboard"
        ? `/login?redirect=${encodeURIComponent(target)}`
        : "/login";
    return <Navigate to={loginPath} replace />;
  }
  const providerKey = user?.id ?? (isGuest ? "guest" : "anon");
  return (
    <KarirfyDataProvider key={providerKey}>
      <Suspense fallback={<WorkstationLoading />}>
        <WebShell />
      </Suspense>
    </KarirfyDataProvider>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard/*" element={<ProtectedWorkstation />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
