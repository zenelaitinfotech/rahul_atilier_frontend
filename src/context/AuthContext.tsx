import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AuthUser {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
  token: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (token: string, userData: Omit<AuthUser, "token">) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem("atelier_user");
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });

  const login = (token: string, userData: Omit<AuthUser, "token">) => {
    const u = { ...userData, token };
    setUser(u);
    localStorage.setItem("atelier_user", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("atelier_user");
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,
      isAdmin: !!user?.isAdmin,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};