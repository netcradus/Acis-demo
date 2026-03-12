import Sidebar from "../Sidebar";
import Topbar from "../Topbar";

import "./DashboardLayout.css";

export default function DashboardLayout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}