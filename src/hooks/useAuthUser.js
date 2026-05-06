import { useState, useEffect } from "react";
import { useApiAuth } from "../auth/apiAuth";

export const useAuthUser = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const authApi = useApiAuth();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMember, setIsMember] = useState(false);
  const [error, setError] = useState(null);
  const [redirectPath, setRedirectPath] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");


      if (token) {
        setIsAuthenticated(true);

        if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            const roles = parsedUser.roles || [];
            const admin = roles.includes("admin");
            const member = roles.includes("member");

            setIsAdmin(admin);
            setIsMember(member);
          } catch {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setUser(null);
            setIsAdmin(false);
            setIsMember(false);
            setRedirectPath("/auth/login");
          }
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setIsAuthenticated(false);
          setRedirectPath("/auth/login");
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
        setIsMember(false);
        setRedirectPath("/auth/login");
      }

      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const getToken = () => localStorage.getItem("token");

  const logout = async () => {
    setIsLoggingOut(true);
    setError(null);
    try {
      await authApi.logout();

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      // console.log("token setelah hapus:", localStorage.getItem("token"));
      window.location.replace("/auth/login");
    } catch (err) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setError(err.message || "Logout gagal");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    isAuthenticated,
    isLoading,
    isLoggingOut,
    user,
    error,
    setError,
    isAdmin,
    isMember,
    redirectPath,
    getToken,
    logout,
  };
};
