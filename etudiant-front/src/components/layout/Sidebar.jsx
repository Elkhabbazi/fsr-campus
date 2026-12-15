
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import "../../styles/sidebar.css";
function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>

        <div>
          <h2>FSR Campus</h2>
          <span>ACADEMIC MANAGEMENT</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">OVERVIEW</p>

        <nav className="sidebar-nav">

          <NavLink to="/" end className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/etudiants" className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            <Users size={19} />
            <span>Students</span>
          </NavLink>

          <NavLink to="/modules" className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }>
            <BookOpen size={19} />
            <span>Modules</span>
          </NavLink>

        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="footer-avatar">FSR</div>
        <div>
          <strong>Faculty of Sciences</strong>
          <span>University Mohammed V</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
