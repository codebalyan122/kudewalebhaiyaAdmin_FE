// src/components/Sidebar.tsx
import React from "react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: "📊" },
  { label: "Pickups", to: "/pickups", icon: "🚛" },
  { label: "Subscriptions", to: "/subscriptions", icon: "🧾" },
  { label: "Collectors", to: "/collectors", icon: "🧹" },
  { label: "Locations", to: "/locations", icon: "🗺️" },
  { label: "Settings", to: "/settings", icon: "⚙️" },
  { label: "Plans", to: "/plans", icon: "📝" },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggle }) => {
  return (
    <aside
      className={`relative h-screen bg-slate-950/95 border-r border-emerald-800/40 text-emerald-50 flex flex-col transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand / Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-emerald-800/40">
        <div className="flex items-center gap-3">
          {/* <div className="h-9 w-9 rounded-2xl bg-emerald-500 flex items-center justify-center text-xl shadow-lg"></div> */}
          <img src="/logo.png" alt="Logo" className="h-6 w-6" />
          {!collapsed && (
            <div>
              <p className="text-sm font-semibold leading-tight">
                KudewaleBhaiya
              </p>
              {/* <p className="text-[11px] text-emerald-200/70">
                Trash Collection Admin
              </p> */}
            </div>
          )}
        </div>
        {onToggle && (
          <button
            onClick={onToggle}
            className="hidden md:flex items-center justify-center h-8 w-8 rounded-xl bg-emerald-900/60 hover:bg-emerald-700/70 text-xs"
          >
            {collapsed ? "»" : "«"}
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-emerald-600/80 text-slate-950 shadow-md"
                      : "text-emerald-100/80 hover:bg-emerald-900/60 hover:text-emerald-50",
                  ].join(" ")
                }
              >
                <span className="text-lg">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-emerald-800/40 px-3 py-3">
        {!collapsed && (
          <div className="mb-2">
            <p className="text-[11px] text-emerald-200/80">
              Logged in as <span className="font-semibold">Admin</span>
            </p>
            <p className="text-[10px] text-emerald-300/70">
              Last sync: 5 mins ago
            </p>
          </div>
        )}
        <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-700/80 hover:bg-red-600 text-[12px] font-medium text-slate-50 py-2">
          <span>Logout</span>
          <span>⏏</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
