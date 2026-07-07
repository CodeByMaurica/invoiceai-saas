import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import RegisterScreen from "./screens/RegisterScreen";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";
import ClientsScreen from "./screens/ClientsScreen";
import InvoicesScreen from "./screens/InvoicesScreen";
import PricingScreen from "./screens/PricingScreen";
import SettingsScreen from "./screens/SettingsScreen";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<LoginScreen />} />

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/clients" element={<ClientsScreen />} />
          <Route path="/invoices" element={<InvoicesScreen />} />
          <Route path="/pricing" element={<PricingScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}