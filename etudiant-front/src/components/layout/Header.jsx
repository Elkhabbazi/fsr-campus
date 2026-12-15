
import { Search, Bell } from "lucide-react";

function Header({ title }) {
  return (
    <header className="header">

      <div className="header-left">
        <div>
          <span className="header-breadcrumb">
            OVERVIEW / {title.toUpperCase()}
          </span>
          <h1>{title}</h1>
        </div>
      </div>

      <div className="header-right">

        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-avatar">
          FZ
        </div>

      </div>

    </header>
  );
}

export default Header;
