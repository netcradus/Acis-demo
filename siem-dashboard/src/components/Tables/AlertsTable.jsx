import "./AlertTable.css";

export default function AlertsTable() {
  const alerts = [
    { name: "Suspicious Login", severity: "High", time: "2m ago" },
    { name: "Malware Signature", severity: "Critical", time: "10m ago" },
    { name: "Port Scan Detected", severity: "Medium", time: "25m ago" },
  ];

  return (
    <>
      <h3>Top Security Alerts</h3>
      <table className="alerts-table">
        <thead>
          <tr>
            <th>Alert</th>
            <th>Severity</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a, i) => (
            <tr key={i}>
              <td>{a.name}</td>
              <td className={a.severity.toLowerCase()}>{a.severity}</td>
              <td>{a.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}