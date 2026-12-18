
import { NavLink } from "react-router-dom";

function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-heading">
        <span>Workspace</span>
        <button
          type="button"
          className="btn-close sidebar-close"
          aria-label="Close navigation"
          onClick={onClose}
        />
      </div>
      <nav className="nav flex-column gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-link sidebar-link ${isActive ? "active" : ""}`
          }
          onClick={onClose}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/applications"
          className={({ isActive }) =>
            `nav-link sidebar-link ${isActive ? "active" : ""}`
          }
          onClick={onClose}
        >
          All Applications
        </NavLink>
        <NavLink
          to="/add-application"
          className={({ isActive }) =>
            `nav-link sidebar-link ${isActive ? "active" : ""}`
          }
          onClick={onClose}
        >
          Add Application
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="small text-muted">Local-first tracker</div>
        <div className="small">Data stays in this browser</div>
      </div>
    </aside>
  );
}

export default Sidebar;
