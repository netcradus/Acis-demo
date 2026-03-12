import { FaSearch } from "react-icons/fa";
import "./Topbar.css";

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="search">
        <FaSearch />
        <input placeholder="Search threats, IPs, logs..." />
      </div>

      <div className="profile">
        <div className="status-dot" />
        <div className="profile-role">
          <strong>SOC Analyst</strong>
          <span>Live Monitoring</span>
        </div>
      </div>
    </header>
  );
}