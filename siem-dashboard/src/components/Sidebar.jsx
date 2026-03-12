import { FaShieldAlt, FaChartLine, FaBell, FaRobot } from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">NETCRADUS</div>
      <div className="logo-subtext">Security Command</div>

      <nav>
        <a className="active" href="#">
          <FaChartLine />
          <span>Dashboard</span>
        </a>

        <a href="#">
          <FaShieldAlt />
          <span>Threats</span>
        </a>

        <a href="#">
          <FaBell />
          <span>Alerts</span>
        </a>

        <a href="#">
          <FaRobot />
          <span>AI Insights</span>
        </a>
      </nav>
    </aside>
  );
}