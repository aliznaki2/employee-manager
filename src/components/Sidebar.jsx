import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiGrid,
  FiUsers,
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import "./Sidebar.css";

const menuItems = [
  { path: "/", icon: FiGrid, label: "Tableau de bord" },
  { path: "/employees", icon: FiUsers, label: "Employés" },
  { path: "/departments", icon: FiBriefcase, label: "Départements" },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  return (
    <motion.aside
      className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      id="main-sidebar"
    >
      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">RH</div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                className="logo-text"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                Manager
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button
          className="sidebar-toggle btn-icon"
          onClick={onToggle}
          aria-label="Toggle sidebar"
          id="sidebar-toggle"
        >
          {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive ? "active" : ""}`}
              id={`nav-${item.path.replace("/", "") || "dashboard"}`}
            >
              {isActive && (
                <motion.div
                  className="sidebar-link-bg"
                  layoutId="activeNav"
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                />
              )}
              <item.icon className="sidebar-link-icon" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    className="sidebar-link-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              className="sidebar-footer-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span className="sidebar-version">v2.0</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
