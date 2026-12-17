import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import { apiRequest } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verify existing login session
  useEffect(() => {

    const checkAuth = async () => {

      const token = localStorage.getItem("techzone_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {

        const data = await apiRequest("/auth/me");

        setCurrentUser(data.user);

      } catch (error) {

        localStorage.removeItem("techzone_token");
        localStorage.removeItem("techzone_user");

      } finally {

        setLoading(false);

      }

    };

    checkAuth();

  }, []);


  // LOGIN
  const login = async (email, password) => {

    const data = await apiRequest("/auth/login", {

      method: "POST",

      body: JSON.stringify({
        email,
        password
      })

    });

    localStorage.setItem("techzone_token", data.token);

    localStorage.setItem(
      "techzone_user",
      JSON.stringify(data.user)
    );

    setCurrentUser(data.user);

    return data.user;

  };


  // SIGNUP
  const signup = async (name, email, password) => {

    const data = await apiRequest("/auth/register", {

      method: "POST",

      body: JSON.stringify({
        name,
        email,
        password
      })

    });

    localStorage.setItem("techzone_token", data.token);

    localStorage.setItem(
      "techzone_user",
      JSON.stringify(data.user)
    );

    setCurrentUser(data.user);

    return data.user;

  };


  // LOGOUT
  const logout = () => {

    localStorage.removeItem("techzone_token");

    localStorage.removeItem("techzone_user");

    setCurrentUser(null);

  };


  const value = {

    currentUser,

    login,

    signup,

    logout,

    loading

  };


  return (

    <AuthContext.Provider value={value}>

      {!loading && children}

    </AuthContext.Provider>

  );

};

export default AuthContext;