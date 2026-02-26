import { BrowserRouter, Routes, Route } from "react-router-dom";
import {AuthProvider} from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import OrderingSystem from "./pages/OrderingSystem"; // تأكدي من المسار الصحيح للملف
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/Dashboard";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Recipes from "./pages/Recipes";
import Sidebar from "./components/Sidebar"
import Dashboardlayut from "./layouts/DashboardLayout";
import Recommendation from "./pages/Recommendation";
import Setting from "./pages/Setting";
import Report from "./pages/Report";

export default function App() {
  return (
    <AuthProvider> 
      <BrowserRouter>
        <Routes>
          {/* مسارات عامة (بدون تسجيل دخول) */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* مسارات محمية (تطلب تسجيل دخول) */}
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          }/>

          {/* إضافة مسار نظام الطلبات الجديد */}
          <Route path="/order" element={
            <ProtectedRoute><OrderingSystem /></ProtectedRoute>
          }/>

          <Route path="/sales" element={
            <ProtectedRoute><Sales /></ProtectedRoute>
          }/>

          <Route path="/inventory" element={
            <ProtectedRoute><Inventory /></ProtectedRoute>
          }/>

          <Route path="/recipes" element={
            <ProtectedRoute><Recipes /></ProtectedRoute>
          }/>
          
          <Route path="/report" element={
            <ProtectedRoute><Report/></ProtectedRoute>
          }/>
          
          <Route path="/recommend" element={
            <ProtectedRoute><Recommendation /></ProtectedRoute>
          }/>
          
          <Route path="/setting" element={
            <ProtectedRoute><Setting /></ProtectedRoute>
          }/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}