
import { Link, NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme, onToggleSidebar }) {
  return (
    <nav className="navbar navbar-expand-lg top-navbar fixed-top">
      <div className="container-fluid">
        <button
          type="button"
          className="btn sidebar-toggle me-2"
          aria-label="Toggle navigation"
          onClick={onToggleSidebar}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <Link className="navbar-brand fw-bold" to="/">
          <span className="brand-mark">JT</span>
          <span className="d-none d-sm-inline">JobTracker</span>
        </Link>
        <div className="ms-auto d-flex align-items-center gap-2">
          <NavLink
            className={({ isActive }) =>
              `nav-link top-nav-link ${isActive ? "active" : ""}`
            }
            to="/"
          >
            Dashboard
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `nav-link top-nav-link d-none d-md-inline ${isActive ? "active" : ""}`
            }
            to="/applications"
          >
            Applications
          </NavLink>
          <button
            type="button"
            className="btn theme-toggle"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            onClick={onToggleTheme}
          >
            {theme === "light" ? "Moon" : "Sun"}
          </button>
          <Link className="btn btn-primary btn-sm" to="/add-application">
            <span className="d-none d-sm-inline">Add Application</span>
            <span className="d-sm-none">Add</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
