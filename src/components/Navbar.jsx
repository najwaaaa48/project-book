import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthUser } from "../hooks/useAuthUser";

const Navbar = ({ pageTitle = "Dashboard" }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const { logout, isLoggingOut, user } = useAuthUser();

  const breadcrumb =
    location.pathname === "/"
      ? "Dashboard"
      : location.pathname.replace("/", "").charAt(0).toUpperCase() +
        location.pathname.replace("/", "").slice(1);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-[#BDA6CE]/20 h-14 flex items-center px-5 gap-3 sm:ml-56">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#5c4270] truncate">
          {pageTitle}
        </p>
        <p className="text-[10px] text-[#9c84b0] flex items-center gap-1">
          <span>Home</span>
          <span className="text-[#BDA6CE]">/</span>
          <span className="text-[#BDA6CE]">{breadcrumb}</span>
        </p>
      </div>

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 bg-[#f7f4fa] border border-[#BDA6CE]/30 rounded-lg px-3 h-8 w-44">
        <svg
          className="w-3.5 h-3.5 text-[#9c7ab8] flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none outline-none text-xs text-[#5c4270] placeholder-[#b0a0c0] w-full"
        />
      </div>

      {/* Settings button */}
      <button className="w-8 h-8 rounded-lg border border-[#BDA6CE]/25 bg-white flex items-center justify-center hover:bg-[#f3eef8] transition-colors cursor-pointer">
        <svg
          className="w-4 h-4 text-[#9c7ab8]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>

      <div className="w-px h-6 bg-[#BDA6CE]/25" />

      {/* Profile dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-transparent hover:bg-[#f3eef8] hover:border-[#BDA6CE]/25 transition-colors cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-[#BDA6CE] flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
            {initials}
          </div>
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-xs font-medium text-[#5c4270] leading-tight">
              {user?.name || "Admin"}
            </span>
            <span className="text-[10px] text-[#9c84b0] leading-tight">
              {user?.roles?.[0] || "Super Admin"}
            </span>
          </div>
          <svg
            className={`w-3.5 h-3.5 text-[#9c7ab8] transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {/* Dropdown menu */}
        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#BDA6CE]/25 rounded-xl shadow-sm z-50 overflow-hidden">
            {/* Profile header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#BDA6CE]/15">
              <div className="w-9 h-9 rounded-full bg-[#BDA6CE] flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#5c4270] truncate">
                  {user?.name || "Admin"}
                </p>
                <p className="text-[10px] text-[#9c84b0] truncate">
                  {user?.email || "-"}
                </p>
              </div>
            </div>

            {/* Menu items */}
            <div className="p-1.5">
              <Link
                to="/profile"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#5c4270] hover:bg-[#f3eef8] cursor-pointer transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-[#9c7ab8]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                My profile
              </Link>
              <Link
                to="/settings"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-[#5c4270] hover:bg-[#f3eef8] cursor-pointer transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-[#9c7ab8]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                Settings
              </Link>

              <div className="h-px bg-[#BDA6CE]/15 my-1" />

              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 18 16"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M1 8h11m0 0L8 4m4 4-4 4m4-11h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"
                  />
                </svg>
                {isLoggingOut ? "Keluar..." : "Log out"}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
