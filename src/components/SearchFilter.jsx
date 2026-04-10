import { FiSearch, FiFilter, FiArrowUp, FiArrowDown } from "react-icons/fi";
import "./SearchFilter.css";

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  department,
  onDepartmentChange,
  status,
  onStatusChange,
  sortField,
  sortDirection,
  onSortChange,
  departments = [],
}) {
  return (
    <div className="search-filter-bar" id="search-filter-bar">
      <div className="filter-search-input">
        <FiSearch className="filter-search-icon" />
        <input
          type="text"
          className="form-input filter-input"
          placeholder="Rechercher par nom, email, poste..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          id="employee-search"
        />
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <FiFilter className="filter-icon" />
          <select
            className="form-input filter-select"
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            id="department-filter"
          >
            <option value="">Tous les départements</option>
            {departments.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>
        </div>

        <select
          className="form-input filter-select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          id="status-filter"
        >
          <option value="">Tous les statuts</option>
          <option value="Actif">Actif</option>
          <option value="Inactif">Inactif</option>
        </select>

        <button
          className="btn-secondary sort-btn"
          onClick={onSortChange}
          id="sort-btn"
        >
          {sortDirection === "asc" ? <FiArrowUp /> : <FiArrowDown />}
          {sortField === "name"
            ? "Nom"
            : sortField === "hireDate"
            ? "Date"
            : "Département"}
        </button>
      </div>
    </div>
  );
}
