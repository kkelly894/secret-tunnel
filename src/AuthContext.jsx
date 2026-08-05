import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  async function signup(username) {
    try {
      const response = await fetch(`${API}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to sign up.");
      }

      setToken(result.token);
      setLocation("TABLET");
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async function authenticate() {
    try {
      if (!token) {
        throw new Error("No token was found. Please enter your name first.");
      }

      const response = await fetch(`${API}/authenticate`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to authenticate.");
      }

      setLocation("TUNNEL");
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  const value = { location, signup, authenticate };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
