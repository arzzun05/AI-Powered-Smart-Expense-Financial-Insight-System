import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import { ToastProvider } from "./context/ToastContext";
import { SkeletonKPI } from "./components/ui/Skeleton";

// Lazy-loaded pages
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Expenses = lazy(() => import("./pages/Expenses"));
const Upload = lazy(() => import("./pages/Upload"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Forecast = lazy(() => import("./pages/Forecast"));
const Anomalies = lazy(() => import("./pages/Anomalies"));
const Insights = lazy(() => import("./pages/Insights"));
const Profile = lazy(() => import("./pages/Profile"));
const Assistant = lazy(() => import("./pages/Assistant"));
const Budget = lazy(() => import("./pages/Budget"));
const Settings = lazy(() => import("./pages/Settings"));

export default function App() {
  const Page = (Component) => (
    <ProtectedRoute>
      <MainLayout>
        <Suspense fallback={<div className="p-6"><SkeletonKPI count={4} /></div>}>
          <Component />
        </Suspense>
      </MainLayout>
    </ProtectedRoute>
  );

  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={
            <Suspense fallback={<div className="p-6"><SkeletonKPI count={1} /></div>}>
              <Login />
            </Suspense>
          } />
          <Route path="/signup" element={
            <Suspense fallback={<div className="p-6"><SkeletonKPI count={1} /></div>}>
              <Signup />
            </Suspense>
          } />

          <Route path="/" element={Page(Dashboard)} />
          <Route path="/expenses" element={Page(Expenses)} />
          <Route path="/budget" element={Page(Budget)} />
          <Route path="/upload" element={Page(Upload)} />
          <Route path="/analytics" element={Page(Analytics)} />
          <Route path="/forecast" element={Page(Forecast)} />
          <Route path="/anomalies" element={Page(Anomalies)} />
          <Route path="/insights" element={Page(Insights)} />
          <Route path="/profile" element={Page(Profile)} />
          <Route path="/assistant" element={Page(Assistant)} />
          <Route path="/settings" element={Page(Settings)} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}