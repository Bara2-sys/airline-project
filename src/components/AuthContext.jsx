import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("airline_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    const saved = JSON.parse(localStorage.getItem("airline_user")) || [];

    const found = saved.find((u) => u.email === email && u.password === password);

    if (found) {
      setUser(found);
      localStorage.setItem("airline_user", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const signup = (userData) => {
    const saved = JSON.parse(localStorage.getItem("airline_user")) || [];
    saved.push(userData);
    localStorage.setItem("airline_user", JSON.stringify(saved));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("airline_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
