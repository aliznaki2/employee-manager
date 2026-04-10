import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

export default function EditEmployee() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/employees/${id}`)
      .then((res) => {
        setEmployee(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="empty-state">
        <h3>Employé non trouvé</h3>
        <p>L'employé demandé n'existe pas.</p>
        <Link to="/employees" className="btn-primary" style={{ marginTop: "var(--space-lg)" }}>
          Retour aux employés
        </Link>
      </div>
    );
  }

  return (
    <div id="edit-employee-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-md)", marginBottom: "var(--space-sm)" }}>
          <Link to="/employees" className="btn-icon" id="back-to-employees-edit">
            <FiArrowLeft />
          </Link>
          <div>
            <h1>Modifier l'employé</h1>
            <p>Modifiez les informations de {employee.name}.</p>
          </div>
        </div>
      </motion.div>

      <EmployeeForm employeeData={employee} isEdit={true} />
    </div>
  );
}
