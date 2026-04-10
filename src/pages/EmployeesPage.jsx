import { useEffect, useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import api from "../services/api";
import EmployeeList from "../components/EmployeeList";
import SearchFilter from "../components/SearchFilter";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/Toast";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const toast = useToast();

  useEffect(() => {
    api.get("/employees").then((res) => {
      setEmployees(res.data);
      setLoading(false);
    });
  }, []);

  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department).filter(Boolean))],
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    let result = [...employees];

    // Search
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(lowerSearch) ||
          e.email.toLowerCase().includes(lowerSearch) ||
          e.poste.toLowerCase().includes(lowerSearch)
      );
    }

    // Department filter
    if (departmentFilter) {
      result = result.filter((e) => e.department === departmentFilter);
    }

    // Status filter
    if (statusFilter) {
      result = result.filter((e) => e.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      let valA = a[sortField] || "";
      let valB = b[sortField] || "";
      if (sortField === "hireDate") {
        valA = new Date(valA);
        valB = new Date(valB);
      }
      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [employees, searchTerm, departmentFilter, statusFilter, sortField, sortDirection]);

  const handleSortChange = useCallback(() => {
    const fields = ["name", "hireDate", "department"];
    const currentIndex = fields.indexOf(sortField);
    if (sortDirection === "desc") {
      setSortField(fields[(currentIndex + 1) % fields.length]);
      setSortDirection("asc");
    } else {
      setSortDirection("desc");
    }
  }, [sortField, sortDirection]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/employees/${deleteTarget.id}`);
      setEmployees((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      toast.success(`${deleteTarget.name} supprimé avec succès.`);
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
    <div id="employees-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <div>
          <h1>Employés</h1>
          <p>{employees.length} employé{employees.length !== 1 ? "s" : ""} au total</p>
        </div>
        <Link to="/add" className="btn-primary" id="add-employee-btn">
          <FiPlus />
          Ajouter
        </Link>
      </motion.div>

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        department={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        sortField={sortField}
        sortDirection={sortDirection}
        onSortChange={handleSortChange}
        departments={departments}
      />

      <EmployeeList
        employees={filteredEmployees}
        onDelete={(emp) => setDeleteTarget(emp)}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Supprimer l'employé"
        message={`Êtes-vous sûr de vouloir supprimer "${deleteTarget?.name}" ? Cette action est irréversible.`}
      />
    </div>
  );
}
