import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import InventoriesPage from "./pages/InventoriesPage";
import InventoryPage from "./pages/InventoryPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import UserDashboard from './pages/UserDashboard';
import { AuthProvider } from './context/AuthContext'; // Import the provider

export default function App() {
  return (
    <AuthProvider> {/* Add AuthProvider here */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="inventories" element={<InventoriesPage />} />
            <Route path="inventories/:id" element={<InventoryPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="dashboard" element={<UserDashboard />} />
          </Route>
          <Route path="login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}