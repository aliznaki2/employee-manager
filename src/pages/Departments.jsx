import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiUsers, FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from "react-icons/fi";
import api from "../services/api";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/Toast";
import "./Departments.css";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDept, setNewDept] = useState({ name: "", description: "" });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const toast = useToast();

  useEffect(() => {
    Promise.all([api.get("/departments"), api.get("/employees")]).then(
      ([depsRes, empsRes]) => {
        setDepartments(depsRes.data);
        setEmployees(empsRes.data);
        setLoading(false);
      }
    );
  }, []);

  const getEmployeeCount = (deptName) =>
    employees.filter((e) => e.department === deptName).length;

  const handleAdd = async () => {
    if (!newDept.name.trim()) return;
    try {
      const res = await api.post("/departments", newDept);
      setDepartments((prev) => [...prev, res.data]);
      setNewDept({ name: "", description: "" });
      setShowAddForm(false);
      toast.success("Département ajouté !");
    } catch {
      toast.error("Erreur lors de l'ajout.");
    }
  };

  const startEdit = (dept) => {
    setEditingId(dept.id);
    setEditName(dept.name);
    setEditDescription(dept.description || "");
  };

  const handleEdit = async (id) => {
    try {
      await api.patch(`/departments/${id}`, { name: editName, description: editDescription });
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === id ? { ...d, name: editName, description: editDescription } : d
        )
      );
      setEditingId(null);
      toast.success("Département modifié !");
    } catch {
      toast.error("Erreur lors de la modification.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/departments/${deleteTarget.id}`);
      setDepartments((prev) => prev.filter((d) => d.id !== deleteTarget.id));
      toast.success("Département supprimé !");
    } catch {
      toast.error("Erreur lors de la suppression.");
    }
    setDeleteTarget(null);
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div id="departments-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <div>
          <h1>Départements</h1>
          <p>{departments.length} département{departments.length !== 1 ? "s" : ""}</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
          id="add-department-btn"
        >
          <FiPlus />
          Ajouter
        </button>
      </motion.div>

      {/* Add Form */}
      {showAddForm && (
        <motion.div
          className="dept-add-form glass"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="form-group">
            <label className="form-label">Nom du département</label>
            <input
              className="form-input"
              placeholder="Ex: Marketing"
              value={newDept.name}
              onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
              id="dept-name-input"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              className="form-input"
              placeholder="Ex: Equipe marketing et communication"
              value={newDept.description}
              onChange={(e) => setNewDept({ ...newDept, description: e.target.value })}
              id="dept-description-input"
            />
          </div>
          <div className="dept-form-actions">
            <button className="btn-secondary" onClick={() => setShowAddForm(false)}>
              <FiX /> Annuler
            </button>
            <button className="btn-primary" onClick={handleAdd} id="save-department-btn">
              <FiCheck /> Enregistrer
            </button>
          </div>
        </motion.div>
      )}

      {/* Department Cards */}
      <motion.div
        className="dept-grid"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {departments.map((dept) => {
          const count = getEmployeeCount(dept.name);
          const isEditing = editingId === dept.id;

          return (
            <motion.div
              key={dept.id}
              className="dept-card card-base"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <div className="dept-card-icon">
                <FiBriefcase />
              </div>

              {isEditing ? (
                <div className="dept-edit-form">
                  <input
                    className="form-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <input
                    className="form-input"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Description"
                    style={{ marginTop: "0.5rem" }}
                  />
                  <div className="dept-edit-actions">
                    <button className="btn-icon" onClick={() => setEditingId(null)}>
                      <FiX />
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => handleEdit(dept.id)}
                      style={{ color: "var(--accent-emerald)" }}
                    >
                      <FiCheck />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h4 className="dept-name">{dept.name}</h4>
                  {dept.description && (
                    <p className="dept-description">{dept.description}</p>
                  )}
                  <div className="dept-meta">
                    <span className="dept-count">
                      <FiUsers /> {count} employé{count !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="dept-actions">
                    <button
                      className="btn-icon action-edit"
                      onClick={() => startEdit(dept)}
                      title="Modifier"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="btn-icon action-delete"
                      onClick={() => setDeleteTarget(dept)}
                      title="Supprimer"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Supprimer le département"
        message={`Êtes-vous sûr de vouloir supprimer "${deleteTarget?.name}" ?`}
      />
    </div>
  );
}
