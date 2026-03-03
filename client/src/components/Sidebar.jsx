import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

// ==== ICON COMPONENTS ====
function IconDashboard() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="3" width="8" height="4" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="13" width="4" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9" y="13" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconOrders() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 4h16v16H4zM8 4v16M16 4v16M4 8h16M4 12h16M4 16h16"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function IconTables() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

// ==== SIDEBAR ====
export default function Sidebar() {
  const links = [
    { path: "/", title: "Dashboard", icon: <IconDashboard /> },
    { path: "/menu", title: "Menu", icon: <IconMenu /> },
    { path: "/orders", title: "Orders", icon: <IconOrders /> },
    { path: "/tables", title: "Tables", icon: <IconTables /> },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.profile}>
        <div className={styles.avatar} aria-hidden></div>
      </div>

      <nav className={styles.nav}>
        {links.map(({ path, title, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `${styles.iconBtn} ${isActive ? styles.active : ""}`
            }
            title={title}
          >
            {icon}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footerDot}></div>
    </aside>
  );
}
