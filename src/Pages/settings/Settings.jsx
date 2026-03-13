import { useContext, useState } from "react";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import { DarkModeContext } from "../../context/darkModeContext";
import "./settings.scss";

const Settings = () => {
  const { darkMode, dispatch } = useContext(DarkModeContext);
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
            <div className="setting-row">
              <span>Modo oscuro</span>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => dispatch({ type: "TOGGLE" })}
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
