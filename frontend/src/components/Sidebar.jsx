
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    path: "/students",
    icon: Users,
  },
  {
    name: "Register Student",
    path: "/register",
    icon: UserPlus,
  },
];

function Sidebar({
  collapsed,
  mobileOpen,
  onClose,
}) {
  return (
    <aside
      id="app-sidebar"
      className={[
        "sidebar",
        collapsed ? "collapsed" : "",
        mobileOpen ? "mobile-open" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Application branding */}

      <div className="sidebar-brand">
        <div
          className="brand-icon"
          aria-hidden="true"
        >
          <GraduationCap size={26} />
        </div>

        <div className="brand-text">
          <h2>EduManage</h2>
          <p>Student Portal</p>
        </div>

        <button
          type="button"
          className="mobile-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={22} />
        </button>
      </div>

      {/* Navigation menu */}

      <nav
        className="sidebar-nav"
        aria-label="Main navigation"
      >
        <p
          className="sidebar-section-label"
          aria-hidden="true"
        >
          Workspace
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              aria-label={item.name}
              title={item.name}
              className={({ isActive }) =>
                `nav-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <Icon
                size={21}
                aria-hidden="true"
              />

              <span className="nav-label">
                {item.name}
              </span>

              <span
                className="nav-active-indicator"
                aria-hidden="true"
              />
            </NavLink>
          );
        })}
      </nav>

      {/* Application footer */}

      <div className="sidebar-footer">
        <div
          className="sidebar-footer-icon"
          aria-hidden="true"
        >
          <GraduationCap size={20} />
        </div>

        <div className="sidebar-footer-info">
          <h4>EduManage</h4>
          <p>Version 1.0</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
