import { useState } from "react";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./settings.scss";

const Settings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoAssignDelivery, setAutoAssignDelivery] = useState(false);
  const [dailyReport, setDailyReport] = useState(true);

  return (
    <div className="settings-page">
      <Sidebar />
      <div className="settings-container">
        <Navbar />
        <div className="settings-content">
          <h1>Settings</h1>
          <div className="settings-card">
            <div className="setting-row">
              <span>Notificaciones por email</span>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={() => setEmailNotifications(!emailNotifications)}
              />
            </div>
            <div className="setting-row">
              <span>Asignar reparto automáticamente</span>
              <input
                type="checkbox"
                checked={autoAssignDelivery}
                onChange={() => setAutoAssignDelivery(!autoAssignDelivery)}
              />
            </div>
            <div className="setting-row">
              <span>Reporte diario</span>
              <input
                type="checkbox"
                checked={dailyReport}
                onChange={() => setDailyReport(!dailyReport)}
              />
            </div>
            <button className="save-btn">Guardar cambios</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
