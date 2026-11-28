
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BookShipment from "./pages/BookShipment";
import LiveTracking from "./pages/LiveTracking";
import ShipmentHistory from "./pages/ShipmentHistory";
import Notifications from "./pages/Notifications";
import AdminDashboard from "./pages/AdminDashboard";

import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Pages */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route
            path="/book-shipment"
            element={<BookShipment />}
          />

          <Route
            path="/tracking"
            element={<LiveTracking />}
          />

          <Route
            path="/history"
            element={<ShipmentHistory />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        </Route>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
