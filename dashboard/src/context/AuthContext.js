import React, { createContext, useContext, useEffect, useState } from "react";
import api, { getApiError } from "../api";

const AuthContext = createContext(null);
const TOKEN_KEY = "tradeflow_token";
const USER_KEY = "tradeflow_user";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoading, setIsLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      return;
    }

    api.get("/auth/me")
      .then((response) => setCurrentUser(response.data.user))
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setCurrentUser(null);
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  const completeAuth = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setToken(data.token);
    setCurrentUser(data.user);
  };

  const login = async (credentials) => {
    try {
      const response = await api.post("/auth/login", credentials);
      completeAuth(response.data);
    } catch (error) {
      throw new Error(getApiError(error));
    }
  };

  const signup = async (details) => {
    try {
      const response = await api.post("/auth/signup", details);
      completeAuth(response.data);
    } catch (error) {
      throw new Error(getApiError(error));
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, token, isAuthenticated: Boolean(token && currentUser), isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
