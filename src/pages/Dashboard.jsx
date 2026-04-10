import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPlus, FiArrowRight, FiUsers, FiTrendingUp } from "react-icons/fi";
import api from "../services/api";
import StatsCards from "../components/StatsCards";
import "./Dashboard.css";

const AVATAR_COLORS = [
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #22d3ee, #3b82f6)",
  "linear-gradient(135deg, #34d399, #22d3ee)",
  "linear-gradient(135deg, #fb923c, #f43f5e)",
  "linear-gradient(135deg, #fbbf24, #fb923c)",
  "linear-gradient(135deg, #a78bfa, #ec4899)",
];

function getInitials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/employees").then((res) => {
      setEmployees(res.data);
      setLoading(false);
    });
  }, []);

  const recentEmployees = [...employees]
    .sort((a, b) => new Date(b.hireDate) - new Date(a.hireDate))
    .slice(0, 5);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard" id="dashboard-page">
      {/* Welcome Banner */}
      <motion.div
        className="welcome-banner glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        <div className="welcome-content">
          <h1>
            Bienvenue, <span className="gradient-text">Admin</span> 👋
          </h1>
          <p>Voici un aperçu de votre équipe aujourd'hui.</p>
        </div>
        <div className="welcome-actions">
          <Link to="/add" className="btn-primary" id="dashboard-add-btn">
            <FiPlus />
            Ajouter un employé
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <StatsCards employees={employees} />

      {/* Recent Employees & Quick Actions */}
      <div className="dashboard-grid">
        {/* Recent Employees */}
        <motion.div
          className="dashboard-section card-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", damping: 20 }}
        >
          <div className="section-header">
            <div className="section-title">
              <FiUsers className="section-icon" />
              <h3>Employés récents</h3>
            </div>
            <Link to="/employees" className="btn-ghost" id="view-all-employees">
              Voir tout <FiArrowRight />
            </Link>
          </div>

          <div className="recent-list">
            {recentEmployees.map((emp) => (
              <div className="recent-item" key={emp.id}>
                <div
                  className="avatar avatar-md"
                  style={{ background: getAvatarColor(emp.name), color: "white" }}
                >
                  {getInitials(emp.name)}
                </div>
                <div className="recent-item-info">
                  <span className="recent-name">{emp.name}</span>
                  <span className="recent-role">{emp.poste}</span>
                </div>
                <span
                  className={`badge ${
                    emp.status === "Actif" ? "badge-success" : "badge-danger"
                  }`}
                >
                  {emp.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="dashboard-section card-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", damping: 20 }}
        >
          <div className="section-header">
            <div className="section-title">
              <FiTrendingUp className="section-icon" />
              <h3>Actions rapides</h3>
            </div>
          </div>

          <div className="quick-actions">
            <Link to="/add" className="quick-action-card" id="quick-add-employee">
              <div className="quick-action-icon" style={{ background: "var(--gradient-primary)" }}>
                <FiPlus />
              </div>
              <div className="quick-action-info">
                <span className="quick-action-title">Nouvel employé</span>
                <span className="quick-action-desc">Ajouter à l'équipe</span>
              </div>
              <FiArrowRight className="quick-action-arrow" />
            </Link>

            <Link to="/employees" className="quick-action-card" id="quick-manage-employees">
              <div className="quick-action-icon" style={{ background: "var(--gradient-success)" }}>
                <FiUsers />
              </div>
              <div className="quick-action-info">
                <span className="quick-action-title">Gérer les employés</span>
                <span className="quick-action-desc">Voir et modifier</span>
              </div>
              <FiArrowRight className="quick-action-arrow" />
            </Link>

            <Link to="/departments" className="quick-action-card" id="quick-departments">
              <div className="quick-action-icon" style={{ background: "var(--gradient-amber)" }}>
                <FiTrendingUp />
              </div>
              <div className="quick-action-info">
                <span className="quick-action-title">Départements</span>
                <span className="quick-action-desc">Organisation de l'équipe</span>
              </div>
              <FiArrowRight className="quick-action-arrow" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
