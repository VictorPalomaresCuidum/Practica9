import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import "./profile.scss";

const Profile = () => {
  return (
    <div className="profile-page">
      <Sidebar />
      <div className="profile-container">
        <Navbar />
        <div className="profile-content">
          <h1>Profile</h1>
          <div className="profile-card">
            <img
              src="https://images.pexels.com/photos/941693/pexels-photo-941693.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
              alt="profile"
            />
            <div className="profile-info">
              <h2>Admin User</h2>
              <p>admin@vadmin.com</p>
              <div className="meta-row">
                <span>Rol</span>
                <strong>Administrador</strong>
              </div>
              <div className="meta-row">
                <span>Teléfono</span>
                <strong>+34 600 123 456</strong>
              </div>
              <div className="meta-row">
                <span>Ubicación</span>
                <strong>Madrid, España</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
