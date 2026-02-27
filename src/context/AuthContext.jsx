import { createContext, useContext, useState } from "react";
import api from "../api/axios";

// 1. إنشاء الـ Context
const AuthContext = createContext({
  user: null,
  login: async () => {},
  logout: () => {},
  loading: false,
});

// 2. الـ Provider Component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveUserSession = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const login = async (data) => {
    setLoading(true);
    try {
      if (data.email === "admin@test.com" && data.password === "123456") {
        const adminUser = { id: 1, name: "Admin Hero", email: "admin@test.com", role: "admin" };
        saveUserSession(adminUser, "fake-admin-token");
        return adminUser;
      }
      if (data.email === "user@test.com" && data.password === "123456") {
        const regularUser = { id: 2, name: "Normal User", email: "user@test.com", role: "user" };
        saveUserSession(regularUser, "fake-user-token");
        return regularUser;
      }

      const res = await api.post("/auth/login", data);
      saveUserSession(res.data.user, res.data.token);
      return res.data.user;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. تصدير الـ Hook بشكل منفصل قد يسبب المشكلة في Fast Refresh 
// الحل: وضع تعليق لتجاوز الـ ESLint في هذا السطر تحديداً
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);