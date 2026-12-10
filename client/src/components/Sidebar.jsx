import React from "react";
import {
  LayoutDashboard,
  Receipt,
  Tags,
  Wallet,
  FileBarChart,
  BarChart3,
  Bell,
  Settings,
  LifeBuoy,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../style/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-header">
          <h1>B App</h1>
          <p>Track expenses and manage budgets</p>
        </div>

        <nav className="sidebar-menu">
          <button
            className="sidebar-item"
            onClick={() => navigate("/")}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("/bill")}
          >
            <Receipt size={20} />
            <span>Bills</span>
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("/categories")}
          >
            <Tags size={20} />
            <span>Categories</span>
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("/budget")}
          >
            <Wallet size={20} />
            <span>Budgets</span>
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("/reports")}
          >
            <FileBarChart size={20} />
            <span>Reports</span>
          </button>

          <button
            className="sidebar-item"
            onClick={() => navigate("/analytics")}
          >
            <BarChart3 size={20} />
            <span>Analytics</span>
          </button>

         

          <button
            className="sidebar-item"
            onClick={() => navigate("/settings")}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>
      </div>

      <div className="sidebar-footer">
        <button
          className="sidebar-item"
          onClick={() => navigate("/support")}
        >
          <LifeBuoy size={20} />
          <span>Support</span>
        </button>

        <button
          className="sidebar-item danger"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;