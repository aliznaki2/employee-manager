import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";

export default function AddEmployee() {
  return (
    <div id="add-employee-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-md)", marginBottom: "var(--space-sm)" }}>
          <Link to="/employees" className="btn-icon" id="back-to-employees">
            <FiArrowLeft />
          </Link>
          <div>
            <h1>Ajouter un employé</h1>
            <p>Remplissez le formulaire pour créer un nouvel employé.</p>
          </div>
        </div>
      </motion.div>

      <EmployeeForm />
    </div>
  );
}
