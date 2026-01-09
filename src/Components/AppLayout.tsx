import "../index.css";
import "./AppLayout.css";
import { NavLink } from "react-router-dom";

const periods = ["Sept 2025 - Jun 2026", "Jul 2025 - Apr 2026"];

export default function AppLayout({children}:{children: React.ReactNode}) {
  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">KBisi</div>
        <div className="sidebar-divider" />


        <nav className="sidebar-menu">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/members"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Members
          </NavLink>

          <NavLink
            to="/investments"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Investments
          </NavLink>

          <NavLink
            to="/payouts"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Payouts
          </NavLink>

          <NavLink
            to="/comission-collected"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Comission Collected
          </NavLink>

          <NavLink
            to="/comission-distributed"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Comission Distributed
          </NavLink>

          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Reports
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `navlink ${isActive ? "navlink-active" : ""}`
            }
          >
            Settings
          </NavLink>
        </nav>
      </aside>

      {/* Main Area */}
      <div className="main">
        {/* Header */}
        <header className="header">
          <select className="period-dropdown">
            {periods.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <div className="header-actions">
            <button className="icon-btn">🌗</button>
            <button className="profile-btn">JD</button>
          </div>
        </header>

        {/* Content */}
        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
}
