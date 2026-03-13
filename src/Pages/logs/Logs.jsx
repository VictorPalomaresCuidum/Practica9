import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./logs.scss";

const rows = [
  { id: "LOG-1001", level: "INFO", message: "Inicio de sesión administrador", date: "13/03/2026 09:12" },
  { id: "LOG-1002", level: "WARN", message: "Tiempo alto en endpoint /orders", date: "13/03/2026 10:03" },
  { id: "LOG-1003", level: "INFO", message: "Pedido #1241 actualizado", date: "13/03/2026 10:21" },
  { id: "LOG-1004", level: "ERROR", message: "Reintento de pago fallido", date: "13/03/2026 11:09" },
];

const Logs = () => {
  return (
    <div className="logs-page">
      <Sidebar />
      <div className="logs-container">
        <Navbar />
        <div className="logs-content">
          <h1>Logs</h1>
          <div className="logs-table">
            <div className="logs-head">
              <span>ID</span>
              <span>Nivel</span>
              <span>Mensaje</span>
              <span>Fecha</span>
            </div>
            {rows.map((row) => (
              <div className="logs-row" key={row.id}>
                <span>{row.id}</span>
                <span className={`level ${row.level.toLowerCase()}`}>{row.level}</span>
                <span>{row.message}</span>
                <span>{row.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logs;
