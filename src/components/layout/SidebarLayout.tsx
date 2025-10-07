import { Link, Outlet, useLocation } from "react-router-dom";
import "./SidebarLayout.css";

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/reports": "Reports",
  "/budget": "Budget",
  "/settings": "Settings",
};

function SidebarLayout() {
  const location = useLocation();
  const pageTitle = pageNames[location.pathname] || "FinMate";

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="app-title">💼 FinMate</h2>
        <nav>
          <ul>
            <li className={location.pathname === "/" ? "active" : ""}>
              <Link to="/">
                <i className="pi pi-home"></i> Dashboard
              </Link>
            </li>
            <li
              className={location.pathname === "/transactions" ? "active" : ""}
            >
              <Link to="/transactions">
                <i className="pi pi-list"></i> Transactions
              </Link>
            </li>
            <li className={location.pathname === "/budget" ? "active" : ""}>
              <Link to="/budgets">
                <i className="pi pi-wallet"></i> Budgets
              </Link>
            </li>
                <li className={location.pathname === "/reports" ? "active" : ""}>
              <Link to="/reports">
                <i className="pi pi-chart-bar"></i> Reports
              </Link>
            </li>
            <li className={location.pathname === "/settings" ? "active" : ""}>
              <Link to="/settings">
                <i className="pi pi-cog"></i> Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="main">
        {/* Header */}
        <header className="header">
          <h3>{pageTitle}</h3>
        </header>

        {/* Page Content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default SidebarLayout;
