import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import "./AIRiskCard.css";

export default function AIRiskCard() {
  const risk = 72;

  return (
    <motion.div
      className="panel ai-card"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <div className="ai-card-header">
        <h3>
          <ShieldAlert size={18} />
          AI Risk Score
        </h3>
        <span className="ai-badge">High</span>
      </div>

      <motion.div
        className="ai-progress-wrap"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      >
        <CircularProgressbar
          value={risk}
          text={`${risk}%`}
          styles={buildStyles({
            textColor: "#ffffff",
            pathColor: "url(#aiRiskGradient)",
            trailColor: "rgba(255,255,255,0.08)",
            textSize: "16px",
            strokeLinecap: "round",
          })}
        />
        <svg style={{ height: 0 }}>
          <defs>
            <linearGradient id="aiRiskGradient" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff3d77" />
              <stop offset="55%" stopColor="#ff7a18" />
              <stop offset="100%" stopColor="#ffc247" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <p className="ai-status danger">Anomaly Detected</p>
      <span className="ai-subtext">Behavior deviation above baseline</span>
    </motion.div>
  );
}