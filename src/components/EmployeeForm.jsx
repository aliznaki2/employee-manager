import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSave, FiX, FiUser, FiMail, FiPhone, FiBriefcase, FiCalendar, FiTag } from "react-icons/fi";
import api from "../services/api";
import { useToast } from "./Toast";
import "./EmployeeForm.css";

export default function EmployeeForm({ employeeData, isEdit = false }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    poste: "",
    department: "",
    status: "Actif",
    hireDate: "",
  });
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    api.get("/departments").then((res) => setDepartments(res.data));
  }, []);

  useEffect(() => {
    if (employeeData) {
      setEmployee(employeeData);
    }
  }, [employeeData]);

  const validate = () => {
    const errs = {};
    if (!employee.name.trim()) errs.name = "Le nom est requis";
    if (!employee.email.trim()) errs.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(employee.email))
      errs.email = "Email invalide";
    if (!employee.poste.trim()) errs.poste = "Le poste est requis";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/employees/${employee.id}`, employee);
        toast.success("Employé modifié avec succès !");
      } else {
        await api.post("/employees", employee);
        toast.success("Employé ajouté avec succès !");
      }
      navigate("/employees");
    } catch (err) {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Nom complet", icon: FiUser, type: "text", placeholder: "Ex: Ali Znaki", required: true },
    { name: "email", label: "Email", icon: FiMail, type: "email", placeholder: "Ex: ali@gmail.com", required: true },
    { name: "phone", label: "Téléphone", icon: FiPhone, type: "tel", placeholder: "Ex: +212 6 12 34 56 78" },
    { name: "poste", label: "Poste", icon: FiTag, type: "text", placeholder: "Ex: Frontend Developer", required: true },
    { name: "hireDate", label: "Date d'embauche", icon: FiCalendar, type: "date" },
  ];

  return (
    <motion.form
      className="employee-form glass"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 20 }}
      id="employee-form"
    >
      <div className="form-grid">
        {fields.map((field) => (
          <div className="form-group" key={field.name}>
            <label className="form-label" htmlFor={`input-${field.name}`}>
              <field.icon className="label-icon" />
              {field.label}
              {field.required && <span className="required-star">*</span>}
            </label>
            <input
              id={`input-${field.name}`}
              className={`form-input ${errors[field.name] ? "input-error" : ""}`}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder || ""}
              value={employee[field.name] || ""}
              onChange={handleChange}
            />
            {errors[field.name] && (
              <span className="form-error">{errors[field.name]}</span>
            )}
          </div>
        ))}

        {/* Department Select */}
        <div className="form-group">
          <label className="form-label" htmlFor="input-department">
            <FiBriefcase className="label-icon" />
            Département
          </label>
          <select
            id="input-department"
            className="form-input"
            name="department"
            value={employee.department}
            onChange={handleChange}
          >
            <option value="">Sélectionner un département</option>
            {departments.map((dep) => (
              <option key={dep.id} value={dep.name}>
                {dep.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Select */}
        <div className="form-group">
          <label className="form-label" htmlFor="input-status">
            Statut
          </label>
          <select
            id="input-status"
            className="form-input"
            name="status"
            value={employee.status}
            onChange={handleChange}
          >
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate(-1)}
          id="form-cancel"
        >
          <FiX />
          Annuler
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={loading}
          id="form-submit"
        >
          <FiSave />
          {loading ? "Enregistrement..." : isEdit ? "Modifier" : "Enregistrer"}
        </button>
      </div>
    </motion.form>
  );
}
