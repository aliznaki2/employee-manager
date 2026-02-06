import { useEffect, useState } from "react";
import api from "../services/api";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api.get("/employees")
      .then(res => setEmployees(res.data));
  }, []);

  const deleteEmployee = (id) => {
    api.delete(`/employees/${id}`)
      .then(() => {
        setEmployees(employees.filter(e => e.id !== id));
      });
  };

  return (
    <div className="container mt-4">
      <h3>Liste des employés</h3>
      <table className="table table-bordered mt-3">
        <thead className="table-dark">
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Poste</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.poste}</td>
              <td>
                <span className={`badge ${emp.status === "Actif" ? "bg-success" : "bg-secondary"}`}>
                  {emp.status}
                </span>
              </td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
