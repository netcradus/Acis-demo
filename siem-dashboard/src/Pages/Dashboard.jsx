import DashboardLayout from "../components/Layout/DashboardLayout";
import StatCard from "../components/Cards/StatCard";
import AIRiskCard from "../components/Cards/AIRiskCard";
import DonutChart from "../components/Charts/DonutChart";
import BarTrendChart from "../components/Charts/BarTrendChart";
import AlertsTable from "../components/Tables/AlertsTable";

import "./Dashboard.css";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="grid">
          <StatCard title="Critical Alerts" value="6,462" trend="+12%" />
          <StatCard title="Agents Offline" value="428" trend="-3%" />
          <StatCard title="Incidents Today" value="154" trend="+8%" />
          <AIRiskCard />

          <div className="panel large">
            <div className="panel-header">
              <h3 className="section-title-gradient">Threat Distribution</h3>
              <span className="panel-subtext">Live breakdown</span>
            </div>
            <DonutChart />
          </div>

          <div className="panel large">
            <div className="panel-header">
              <h3 className="section-title-gradient">Incident Trend</h3>
              <span className="panel-subtext">Last 7 days</span>
            </div>
            <BarTrendChart />
          </div>

          <div className="panel full">
            <div className="panel-header">
              <h3 className="section-title-gradient">Recent Alerts</h3>
              <span className="panel-subtext">SOC feed</span>
            </div>
            <AlertsTable />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}