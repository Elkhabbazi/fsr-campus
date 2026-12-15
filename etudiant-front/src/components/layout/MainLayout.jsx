
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "../../styles/layout.css";

function MainLayout() {
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/etudiants": "Students",
    "/modules": "Modules",
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Header title={currentTitle} />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
