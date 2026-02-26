import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext({
  user: null,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [loading, setLoading] = useState(false);

  const login = async (data) => {
    setLoading(true);

    try {
      // 🟢 Fake login for testing
      if (
        data.email === "test@fake.com" &&
        data.password === "123456"
      ) {
        const fakeUser = {
          id: 1,
          name: "Test User",
          email: "test@fake.com",
        };
        

        localStorage.setItem("token", "fake-jwt-token");
        localStorage.setItem("user", JSON.stringify(fakeUser));
        setUser(fakeUser);

        setLoading(false);
        return;
      }

      // 🟡 Real login using API
      const res = await api.post("/auth/login", data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please check your email and password.");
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

export const useAuth = () => useContext(AuthContext);
