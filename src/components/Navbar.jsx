import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">Employee Manager</Link>
      <Link className="btn btn-outline-light" to="/add">
        + Ajouter Employé
      </Link>
    </nav>
  );
}
