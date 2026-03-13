import { useContext } from "react";
import Home from "./Pages/home"
import Login from "./Pages/login/Login.jsx"
import List from "./Pages/list/List.jsx"
import Single from "./Pages/single/Single.jsx"
import New from "./Pages/new/New.jsx"
import Orders from "./Pages/orders/Orders.jsx"
import Delivery from "./Pages/delivery/Delivery.jsx"
import Stats from "./Pages/stats/Stats.jsx"
import Notifications from "./Pages/notifications/Notifications.jsx"
import SystemHealth from "./Pages/system-health/SystemHealth.jsx"
import Logs from "./Pages/logs/Logs.jsx"
import Settings from "./Pages/settings/Settings.jsx"
import Profile from "./Pages/profile/Profile.jsx"
import Logout from "./Pages/logout/Logout.jsx"
import { userInputs, productInputs } from "./formSource";

import {
BrowserRouter,
Routes,
Route,
} from "react-router-dom";
import { DarkModeContext } from "./context/darkModeContext";
import "./appdarc.scss";
import { productColumns, productRows } from "./datatablesource.js";
import { userColumns, userRows } from "./datatablesource";



function App() {
  const { darkMode } = useContext(DarkModeContext);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="login" element={<Login/>} />
            <Route path="users">
              <Route index element={<List columns={userColumns} rows={userRows} />} />
              <Route path=":usersId" element={<Single imp/>} />
              <Route path="new" element={<New inputs={userInputs} title="Add New User" />} />
            </Route>
            <Route path="products">
              <Route index element={<List columns={productColumns} rows={productRows} />} />
              <Route path=":productId" element={<Single />} />
              <Route path="new" element={<New inputs={productInputs} title="Add New Product" />} />
            </Route>
            <Route path="orders">
              <Route index element={<Orders />} />
            </Route>
            <Route path="delivery">
              <Route index element={<Delivery />} />
            </Route>
            <Route path="stats">
              <Route index element={<Stats />} />
            </Route>
            <Route path="notifications">
              <Route index element={<Notifications />} />
            </Route>
            <Route path="system-health">
              <Route index element={<SystemHealth />} />
            </Route>
            <Route path="logs">
              <Route index element={<Logs />} />
            </Route>
            <Route path="settings">
              <Route index element={<Settings />} />
            </Route>
            <Route path="profile">
              <Route index element={<Profile />} />
            </Route>
            <Route path="logout">
              <Route index element={<Logout />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
