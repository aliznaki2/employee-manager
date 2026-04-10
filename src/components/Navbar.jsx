import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FiSearch, FiBell, FiMenu, FiUser, FiLogOut, FiSettings, FiX } from "react-icons/fi";
import "./Navbar.css";

const pageTitles = {
  "/": "Tableau de bord",
  "/employees": "Employés",
  "/add": "Ajouter un employé",
  "/departments": "Départements",
};

const notifications = [
  { id: 1, text: "Nouvelle employée ajoutée : Leila Hajji", time: "Il y a 2h", read: false },
  { id: 2, text: "Département Marketing créé", time: "Il y a 5h", read: false },
  { id: 3, text: "Mise à jour du statut de Karim Ouaddi", time: "Hier", read: true },
];

export default function Navbar() {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const getTitle = () => {
    if (location.pathname.startsWith("/edit/")) return "Modifier l'employé";
    return pageTitles[location.pathname] || "RH Manager";
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="top-navbar glass" id="top-navbar">
      <div className="navbar-left">
        <button className="btn-icon mobile-menu-btn" id="mobile-menu-btn">
          <FiMenu />
        </button>
        <div className="navbar-title">
          <h2>{getTitle()}</h2>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <FiSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher..."
            id="global-search"
          />
        </div>

        {/* Notifications Dropdown */}
        <div className="dropdown-wrapper" ref={notifRef}>
          <button
            className={`btn-icon navbar-notification ${showNotifications ? "active" : ""}`}
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            id="notifications-btn"
          >
            <FiBell />
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>

          {showNotifications && (
            <div className="dropdown-menu notification-dropdown" id="notification-dropdown">
              <div className="dropdown-header">
                <h4>Notifications</h4>
                <button className="btn-ghost dropdown-close-btn" onClick={() => setShowNotifications(false)}>
                  <FiX />
                </button>
              </div>
              <div className="dropdown-body">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`notification-item ${!notif.read ? "unread" : ""}`}
                  >
                    <div className="notification-content">
                      <p className="notification-text">{notif.text}</p>
                      <span className="notification-time">{notif.time}</span>
                    </div>
                    {!notif.read && <span className="notif-unread-dot"></span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="dropdown-wrapper" ref={profileRef}>
          <button
            className={`navbar-avatar-btn ${showProfile ? "active" : ""}`}
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            id="user-avatar"
          >
            <div
              className="avatar avatar-md"
              style={{ background: "var(--gradient-primary)", color: "white" }}
            >
              AZ
            </div>
          </button>

          {showProfile && (
            <div className="dropdown-menu profile-dropdown" id="profile-dropdown">
              <div className="profile-dropdown-header">
                <div
                  className="avatar avatar-lg"
                  style={{ background: "var(--gradient-primary)", color: "white" }}
                >
                  AZ
                </div>
                <div className="profile-info">
                  <span className="profile-name">Ali Znaki</span>
                  <span className="profile-email">ali@gmail.com</span>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-body">
                <button className="dropdown-item" onClick={() => { setShowProfile(false); }}>
                  <FiUser />
                  Mon profil
                </button>
                <button className="dropdown-item" onClick={() => { setShowProfile(false); }}>
                  <FiSettings />
                  Paramètres
                </button>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item dropdown-item-danger" onClick={() => { setShowProfile(false); }}>
                  <FiLogOut />
                  Déconnexion
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
