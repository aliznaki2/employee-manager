import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function EmployeeForm() {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    poste: "",
    status: "Actif"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/employees", employee)
      .then(() => navigate("/"));
  };

  return (
    <div className="container mt-4">
      <h3>Ajouter un employé</h3>

      <form className="card p-4 shadow" onSubmit={handleSubmit}>
        <input className="form-control mb-3"
          name="name"
          placeholder="Nom"
          onChange={handleChange}
        />

        <input className="form-control mb-3"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input className="form-control mb-3"
          name="poste"
          placeholder="Poste"
          onChange={handleChange}
        />

        <select
          className="form-select mb-3"
          name="status"
          onChange={handleChange}
        >
          <option>Actif</option>
          <option>Inactif</option>
        </select>

        <button className="btn btn-success">Enregistrer</button>
      </form>
    </div>
  );
}
