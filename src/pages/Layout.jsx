import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./Dashboard.css";
export default function Layout() {
  const location = useLocation();

  const pageNames = {
    "/dashboard": "Dashboard",
    "/students": "Students",
    "/lecturers": "Lecturers",
    "/courses": "Courses",
    "/assignments": "Assignments",
    "/peer-reviews": "Peer Reviews",
    "/reports": "Reports",
    "/settings": "Settings",
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="logo">PMS</div>
          <h2>PMS</h2>
        </div>

        <ul className="menu">

          <li>
            <NavLink to="/dashboard">
              <span>🏠</span> Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/students">
              <span>👨‍🎓</span> Students
            </NavLink>
          </li>

          <li>
            <NavLink to="/lecturers">
              <span>👨‍🏫</span> Lecturers
            </NavLink>
          </li>

          <li>
            <NavLink to="/courses">
              <span>📚</span> Courses
            </NavLink>
          </li>

          <li>
            <NavLink to="/assignments">
              <span>📝</span> Assignments
            </NavLink>
          </li>

          <li>
            <NavLink to="/peer-reviews">
              <span>⭐</span> Peer Reviews
            </NavLink>
          </li>

          <li>
            <NavLink to="/reports">
              <span>📊</span> Reports
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings">
              <span>⚙</span> Settings
            </NavLink>
          </li>

        </ul>
      </aside>

      {/* Main */}
      <main className="main">

        <header className="topbar">
          <h1>{pageNames[location.pathname]}</h1>

          <div className="profile">
            Admin
          </div>
        </header>

        {/* यो ठाउँमा clicked page आउँछ */}
        <Outlet />

      </main>

    </div>
  );
}