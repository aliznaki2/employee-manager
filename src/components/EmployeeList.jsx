import { motion } from "framer-motion";
import { FiEdit2, FiTrash2, FiMail, FiPhone, FiBriefcase, FiCalendar } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./EmployeeList.css";

const AVATAR_COLORS = [
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #22d3ee, #3b82f6)",
  "linear-gradient(135deg, #34d399, #22d3ee)",
  "linear-gradient(135deg, #fb923c, #f43f5e)",
  "linear-gradient(135deg, #fbbf24, #fb923c)",
  "linear-gradient(135deg, #a78bfa, #ec4899)",
];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", damping: 20, stiffness: 200 } },
};

export default function EmployeeList({ employees = [], onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <FiBriefcase />
        <h3>Aucun employé trouvé</h3>
        <p>Ajoutez votre premier employé pour commencer.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="employee-grid"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      id="employee-list"
    >
      {employees.map((emp) => (
        <motion.div
          key={emp.id}
          className="employee-card card-base"
          variants={cardVariants}
          layout
        >
          {/* Card Header */}
          <div className="employee-card-header">
            <div
              className="avatar avatar-lg"
              style={{ background: getAvatarColor(emp.name), color: "white" }}
            >
              {getInitials(emp.name)}
            </div>
            <div className="employee-card-actions">
              <Link
                to={`/edit/${emp.id}`}
                className="btn-icon action-edit"
                title="Modifier"
                id={`edit-${emp.id}`}
              >
                <FiEdit2 />
              </Link>
              <button
                className="btn-icon action-delete"
                onClick={() => onDelete(emp)}
                title="Supprimer"
                id={`delete-${emp.id}`}
              >
                <FiTrash2 />
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="employee-card-body">
            <h4 className="employee-name">{emp.name}</h4>
            <span className="employee-role">{emp.poste}</span>

            <div className="employee-details">
              <div className="employee-detail">
                <FiMail />
                <span>{emp.email}</span>
              </div>
              {emp.phone && (
                <div className="employee-detail">
                  <FiPhone />
                  <span>{emp.phone}</span>
                </div>
              )}
              {emp.department && (
                <div className="employee-detail">
                  <FiBriefcase />
                  <span>{emp.department}</span>
                </div>
              )}
              {emp.hireDate && (
                <div className="employee-detail">
                  <FiCalendar />
                  <span>{new Date(emp.hireDate).toLocaleDateString("fr-FR")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Card Footer */}
          <div className="employee-card-footer">
            <span
              className={`badge ${
                emp.status === "Actif" ? "badge-success" : "badge-danger"
              }`}
            >
              <span
                className={`status-dot ${
                  emp.status === "Actif" ? "active" : "inactive"
                }`}
              ></span>
              {emp.status}
            </span>
            {emp.department && (
              <span className="badge badge-info">{emp.department}</span>
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
