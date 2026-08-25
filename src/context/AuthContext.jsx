import { createContext, useContext, useEffect, useState } from "react";
import apiFetch from "../utils/apiFetch";

const AuthContext = createContext(null);
const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/auth/me`, {
          method: "GET",
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error);
        }
        setUser(data.user);
      } catch (error) {
        console.log(error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  async function login(email, password) {
    try {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Login Failed");
      }
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.log(error);
      setUser(null);
      return { success: false, error: error.message };
    }
  }

  async function register(email, password, username) {
    try {
      const response = await fetch(`${BASE_URL}/api/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, username }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Registeration Failed");
      }
      setUser(data.user);
      return { success: true };
    } catch (error) {
      console.log(error);
      setUser(null);
      return { success: false, error: error.message };
    }
  }

  async function logout() {
    try {
      const response = await apiFetch(`${BASE_URL}/api/auth/logout`, {});
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setUser(null);
    } catch (error) {
      console.log(error);
    } finally {
      setUser(null);
    }
  }
  function updateUser(updatedFields) {
    setUser((prevUser) => ({ ...prevUser, ...updatedFields }));
  }
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
