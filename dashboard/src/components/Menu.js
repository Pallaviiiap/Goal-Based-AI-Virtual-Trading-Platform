import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import {
  BarChart3,
  BriefcaseBusiness,
  Grid2X2,
  LayoutDashboard,
  ListOrdered,
  WalletCards,
  LogOut,
  Target,
  Sparkles,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Menu = () => {
    const location = useLocation();
    const { currentUser, logout } = useAuth();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const menuGroups = [
      {
        label: "Overview",
        items: [{ label: "Dashboard", path: "/", icon: LayoutDashboard }],
      },
      {
        label: "Invest",
        items: [
          { label: "Portfolio", path: "/holdings", icon: BriefcaseBusiness },
          { label: "Positions", path: "/positions", icon: BarChart3 },
          { label: "Orders", path: "/orders", icon: ListOrdered },
          { label: "Goals", path: "/goals", icon: Target },
          { label: "Portfolio Intelligence", path: "/portfolio-intelligence", icon: Sparkles },
        ],
      },
      {
        label: "Account",
        items: [
          { label: "Funds", path: "/funds", icon: WalletCards },
          { label: "Apps", path: "/apps", icon: Grid2X2 },
        ],
      },
    ];

  return (
    <aside className={isMobileOpen ? "menu-container mobile-open" : "menu-container"}>
      <div className="mobile-menu-row">
        <Link className="brand-mark" to="/" aria-label="Tradeflow dashboard home">
        <span className="brand-symbol">T</span>
        <span>tradeflow</span>
        </Link>
        <button className="mobile-menu-button" type="button" aria-label={isMobileOpen ? "Close navigation" : "Open navigation"} onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>
      <nav className="menus" aria-label="Main navigation">
        {menuGroups.map((group) => (
          <div className="menu-group" key={group.label}>
            <p className="menu-group-label">{group.label}</p>
            {group.items.map(({ label, path, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link className={active ? "menu selected" : "menu"} to={path} key={path} onClick={() => setIsMobileOpen(false)}>
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-status"><span /> Virtual trading mode</div>
        <div className="sidebar-user"><div className="avatar">{(currentUser?.name || "U").slice(0, 2).toUpperCase()}</div><span>{currentUser?.name || "User"}</span><button type="button" aria-label="Log out" title="Log out" onClick={logout}><LogOut size={15} /></button></div>
        <p>Tradeflow v1.0</p>
      </div>
    </aside>
  );
};

export default Menu;