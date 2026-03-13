import Home from "./Pages/home"
import Login from "./Pages/login/Login.jsx"
import List from "./Pages/list/List.jsx"
import Single from "./Pages/single/Single.jsx"
import New from "./Pages/new/New.jsx"
import Orders from "./Pages/orders/Orders.jsx"
import Delivery from "./Pages/delivery/Delivery.jsx"
import Stats from "./Pages/stats/Stats.jsx"
import { userInputs, productInputs } from "./formSource";

import {
BrowserRouter,
Routes,
Route,
} from "react-router-dom";
import { productColumns, productRows } from "./datatablesource.js";
import { userColumns, userRows } from "./datatablesource";



function App() {
  return (
    <div className="App">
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
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
