import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export type AuthUser = {
  email: string;
  name?: string;
  sub: string; // mapped to backend user _id for full compatibility
  _id?: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user?: AuthUser;
  loginWithRedirect: () => Promise<void>;
  logout: (options?: any) => void;
  getAccessTokenSilently: () => Promise<string>;
  loginLocally: (token: string, userData: any) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth0 = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth0 must be used within an AuthProvider");
  }
  return context;
};

export const LocalAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("zaika_auth_user");
    
    if (token && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    } else {
      setIsAuthenticated(false);
      setUser(undefined);
    }
    setIsLoading(false);
  }, []);

  const loginWithRedirect = async () => {
    navigate("/login");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("zaika_auth_user");
    setIsAuthenticated(false);
    setUser(undefined);
    toast.success("Successfully logged out!");
    navigate("/");
  };

  const getAccessTokenSilently = async () => {
    return localStorage.getItem("token") || "";
  };

  const loginLocally = (token: string, userData: any) => {
    const mappedUser: AuthUser = {
      email: userData.email,
      name: userData.name || "",
      sub: userData._id || userData.auth0Id || "",
      _id: userData._id,
    };
    
    localStorage.setItem("token", token);
    localStorage.setItem("zaika_auth_user", JSON.stringify(mappedUser));
    setIsAuthenticated(true);
    setUser(mappedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        user,
        loginWithRedirect,
        logout,
        getAccessTokenSilently,
        loginLocally,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
