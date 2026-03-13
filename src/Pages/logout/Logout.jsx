import { Link } from "react-router-dom";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./logout.scss";

const Logout = () => {
  return (
    <div className="logout-page">
      <Sidebar />
      <div className="logout-container">
        <Navbar />
        <div className="logout-content">
          <div className="logout-card">
            <h1>Logout</h1>
            <p>Has cerrado sesión correctamente.</p>
            <Link to="/login" className="go-login-btn">
              Ir a Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
