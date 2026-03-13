import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./notifications.scss";

const notifications = [
  { id: 1, type: "Pedido", message: "Nuevo pedido #1241 recibido.", time: "Hace 5 min" },
  { id: 2, type: "Entrega", message: "Pedido #1238 cambiado a en reparto.", time: "Hace 22 min" },
  { id: 3, type: "Cliente", message: "Nuevo cliente registrado: Lucas Rey.", time: "Hace 1 h" },
  { id: 4, type: "Sistema", message: "Backup diario completado correctamente.", time: "Hace 3 h" },
];

const Notifications = () => {
  return (
    <div className="notifications-page">
      <Sidebar />
      <div className="notifications-container">
        <Navbar />
        <div className="notifications-content">
          <h1>Notifications</h1>
          <div className="notifications-list">
            {notifications.map((item) => (
              <div className="notification-item" key={item.id}>
                <span className="badge">{item.type}</span>
                <p>{item.message}</p>
                <small>{item.time}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
