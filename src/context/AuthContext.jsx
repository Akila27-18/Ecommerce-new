import React, { createContext, useState, useMemo } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { username, role }

  const login = (username, role = "student") => setUser({ username, role });
  const logout = () => setUser(null);
  const switchRole = (role) => setUser((u) => (u ? { ...u, role } : u));

  const value = useMemo(() => ({ user, login, logout, switchRole }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
