import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ShieldAlert } from "lucide-react";

const data = [
  { name: "Malware", value: 35 },
  { name: "Phishing", value: 25 },
  { name: "Ransomware", value: 15 },
  { name: "Zero-Day", value: 25 },
];

const COLORS = ["#ff3d77", "#ff7a18", "#ffc247", "#ff5e62"];

export default function DonutChart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>
          <ShieldAlert size={18} />
          Threat Classification
        </h3>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={68}
            outerRadius={102}
            paddingAngle={4}
            dataKey="value"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={2}
          >
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>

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

          <Legend
            wrapperStyle={{
              fontSize: "13px",
              color: "#a7adbd",
              paddingTop: "10px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}