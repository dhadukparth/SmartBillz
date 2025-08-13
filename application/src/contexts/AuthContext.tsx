import React, { createContext, useContext, useEffect, useState } from "react";
import { LocalKeys } from "../constants";
import AsyncStorageService from "../lib/AsyncStorage";
import { AuthService } from "../service/auth";

export interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  loginUser: any;
  login: (token: { access: string; refresh: string }) => Promise<void>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [loginUser, setLoginUser] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const doGetSingleUser = async (): Promise<any> => {
    try {
      await AuthService.getProfile({
        setLoading: setIsLoading,
        onSuccess: (data) => {
          setLoginUser(data?.data);
          setIsAuthenticated(true);
        },
      });
    } catch (error) {
      return null;
    }
  };

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorageService.getItem(LocalKeys.accessToken);

      if (token) {
        doGetSingleUser();
      } else {
        setIsAuthenticated(false);
        setLoginUser(null);
      }
    } catch (error) {
      console.error("Error checking auth status:", error);
      setIsAuthenticated(false);
      setLoginUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (token: { access: string; refresh: string }) => {
    try {
      // Save tokens to storage
      await AsyncStorageService.setItem(LocalKeys.accessToken, token.access);
      await AsyncStorageService.setItem(LocalKeys.refreshToken, token.refresh);

      setIsAuthenticated(true);
      const userData = await doGetSingleUser();
      if (userData) {
        setLoginUser(userData);
      }
    } catch (error) {
      setIsAuthenticated(false);
      setLoginUser(null);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorageService.removeItem(LocalKeys.accessToken);
      await AsyncStorageService.removeItem(LocalKeys.refreshToken);
      setIsAuthenticated(false);
      setLoginUser(null);
    } catch (error) {
      console.error("Error removing token:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        loginUser,
        login,
        logout,
        checkAuthStatus,
      }}
    >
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
