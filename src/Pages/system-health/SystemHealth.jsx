import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./systemHealth.scss";

const metrics = [
  { id: 1, name: "API", value: "99.9%", status: "healthy" },
  { id: 2, name: "Base de datos", value: "98.7%", status: "healthy" },
  { id: 3, name: "Cola de pedidos", value: "2 retrasados", status: "warning" },
  { id: 4, name: "Storage", value: "74% usado", status: "healthy" },
];

const SystemHealth = () => {
  return (
    <div className="system-health-page">
      <Sidebar />
      <div className="system-health-container">
        <Navbar />
        <div className="system-health-content">
          <h1>System Health</h1>
          <div className="health-grid">
            {metrics.map((item) => (
              <div className="health-card" key={item.id}>
                <span>{item.name}</span>
                <strong>{item.value}</strong>
                <div className={`status ${item.status}`}>
                  {item.status === "healthy" ? "OK" : "Atención"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealth;
