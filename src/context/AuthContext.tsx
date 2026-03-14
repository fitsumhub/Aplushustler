import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import api from "@/utils/api";

interface LoginResult {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string, pin: string) => Promise<LoginResult>;
  logout: () => void;
  changeCredentials: (currentPassword: string, newPassword: string, newPin: string) => Promise<LoginResult>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (password: string, pin: string): Promise<LoginResult> => {
    try {
      const response = await api.post("/auth/login", { password, pin });
      if (response.data.success) {
        localStorage.setItem("admin_token", response.data.token);
        setIsAuthenticated(true);
        return { success: true };
      }
      return { success: false, error: "Invalid credentials." };
    } catch (error: unknown) {
      let message = "Login failed.";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }
      return { success: false, error: message };
    }
  };

  const changeCredentials = async (currentPassword: string, newPassword: string, newPin: string): Promise<LoginResult> => {
    try {
      const response = await api.post("/auth/change-credentials", { 
        currentPassword, 
        newPassword, 
        newPin 
      });
      if (response.data.success) {
        return { success: true };
      }
      return { success: false, error: "Failed to update credentials." };
    } catch (error: unknown) {
      let message = "Update failed.";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }
      return { success: false, error: message };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_token");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, changeCredentials, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
