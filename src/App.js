import Home from "./Pages/home/Home.jsx"
import Login from "./Pages/login/Login.jsx"
import List from "./Pages/list/List.jsx"
import Single from "./Pages/single/Single.jsx"
import New from "./Pages/new/New.jsx"
import {
BrowserRouter,
Routes,
Route,
} from "react-router-dom"

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="users">
              <Route index element={<List />} />
              <Route path=":usersId" element={<Single />} />
              <Route path=":New" element={<New />} />
            </Route>
            <Route path="product">
              <Route index element={<List />} />
              <Route path=":productId" element={<Single />} />
              <Route path=":New" element={<New />} />
            </Route>
            <Route path="new" element={<New />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
