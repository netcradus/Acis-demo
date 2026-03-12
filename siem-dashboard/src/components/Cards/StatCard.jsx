import { motion } from "framer-motion";
import CountUp from "react-countup";
import { TrendingUp, TrendingDown } from "lucide-react";
import "./StatCard.css";

export default function StatCard({ title, value, trend }) {
  const isPositive = trend.startsWith("+");
  const numericValue = parseInt(String(value).replace(/,/g, ""), 10);

  return (
    <motion.div
      className="panel stat-card"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <div className="stat-card-top">
        <p className="stat-title">{title}</p>
        <div className={`stat-badge ${isPositive ? "up" : "down"}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        </div>
      </div>

      <h2 className="stat-value">
        <CountUp end={numericValue} duration={1.8} separator="," />
      </h2>

      <div className={`stat-trend ${isPositive ? "up" : "down"}`}>
        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{trend} vs last week</span>
      </div>

      <div className="stat-glow" />
    </motion.div>
  );
}