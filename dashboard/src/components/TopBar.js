import React from "react";
import { Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const TopBar = () => {
  const { currentUser } = useAuth();
  const initials = (currentUser?.name || "User").slice(0, 2).toUpperCase();
  return (
    <div className="topbar-container">
      <div>
        <p className="eyebrow">PORTFOLIO OVERVIEW</p>
        <h1 className="topbar-title">Good morning, {currentUser?.name || "User"}</h1>
      </div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={16} aria-hidden="true" />
          <input aria-label="Search dashboard" placeholder="Search" />
          <span>⌘ K</span>
        </label>
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>
        <div className="topbar-profile">
          <div className="avatar">{initials}</div>
          <div>
            <strong>{currentUser?.name || "User"}</strong>
            <span>Personal account</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;