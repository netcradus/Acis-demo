import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { BarChart3 } from "lucide-react";

const data = [
  { day: "Mon", alerts: 120 },
  { day: "Tue", alerts: 98 },
  { day: "Wed", alerts: 140 },
  { day: "Thu", alerts: 210 },
  { day: "Fri", alerts: 160 },
];

export default function BarTrendChart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>
          <BarChart3 size={18} />
          Weekly Alert Trend
        </h3>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.06)"
            vertical={false}
          />

          <XAxis
            dataKey="day"
            stroke="#8f97aa"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            stroke="#8f97aa"
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
            contentStyle={{
              background: "#14141d",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              color: "#fff",
            }}
            itemStyle={{ color: "#fff" }}
            labelStyle={{ color: "#a7adbd" }}
          />

          <Bar
            dataKey="alerts"
            radius={[8, 8, 0, 0]}
            fill="url(#alertGradient)"
          />

          <defs>
            <linearGradient id="alertGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff3d77" />
              <stop offset="55%" stopColor="#ff7a18" />
              <stop offset="100%" stopColor="#ffc247" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}