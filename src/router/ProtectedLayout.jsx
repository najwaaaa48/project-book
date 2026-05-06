import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import LoadingSpinner from "../components/loading/LoadingSpinner";
import { useAuthUser } from "../hooks/useAuthUser";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function ProtectedLayout() {
  const { isLoading, isAuthenticated, user } = useAuthUser();
  const location = useLocation();

  const [sidebarState, setSidebarState] = useState(
    () => localStorage.getItem("sidebar-state") || "show-sidebar"
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (user?.role === "Member") {
    return <Navigate to="/forbidden" state={{ from: location }} replace />;
  }

  const toggleSidebar = () => {
    const newState =
      sidebarState === "show-sidebar" ? "mini-sidebar" : "show-sidebar";
    setSidebarState(newState);
    localStorage.setItem("sidebar-state", newState);
  };

  return (
    <div
      className={`page-wrapper ${sidebarState}`}
      id="main-wrapper"
      data-layout="vertical"
      data-navbarbg="skin6"
      data-sidebartype="full"
      data-sidebar-position="fixed"
      data-header-position="fixed"
    >
      <Sidebar toggleSidebar={toggleSidebar} />

      <div className="body-wrapper">
        <Navbar toggleSidebar={toggleSidebar} user={user} />
        <div className="container-fluid">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
