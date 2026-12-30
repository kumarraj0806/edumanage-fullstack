
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
} from "lucide-react";

import "../styles/header.css";

function Header({
  title,
  onToggleSidebar,
  collapsed = false,
  mobileOpen = false,
  isMobile = false,
}) {
  const ToggleIcon = collapsed
    ? PanelLeftOpen
    : PanelLeftClose;

  const isExpanded = isMobile
    ? mobileOpen
    : !collapsed;

  const toggleLabel = isMobile
    ? mobileOpen
      ? "Close navigation menu"
      : "Open navigation menu"
    : collapsed
      ? "Expand sidebar"
      : "Collapse sidebar";

  return (
    <header className="header">
      <div className="header-left">
        <button
          id="sidebar-toggle"
          type="button"
          className="menu-toggle"
          onClick={onToggleSidebar}
          aria-label={toggleLabel}
          aria-controls="app-sidebar"
          aria-expanded={isExpanded}
          title={toggleLabel}
        >
          <ToggleIcon
            size={21}
            className="desktop-toggle-icon"
            aria-hidden="true"
          />

          <Menu
            size={23}
            className="mobile-toggle-icon"
            aria-hidden="true"
          />
        </button>

        <div className="header-title">
          <h1>{title}</h1>
          <p>Student Management Portal</p>
        </div>
      </div>

      <div className="header-right">
        <div
          className="header-divider"
          aria-hidden="true"
        />

        <div className="header-profile">
          <div
            className="profile-avatar"
            aria-hidden="true"
          >
            <UserRound size={22} />
          </div>

          <div className="profile-info">
            <h4>Administrator</h4>
            <p>Management Portal</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
