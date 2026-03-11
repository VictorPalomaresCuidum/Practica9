import "./sidevar.scss"
import DashboardIcon from '@mui/icons-material/Dashboard';

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="top">
                <span className="logo">VAdmin</span>
            </div>
            <hr />
            <div className="center">
                <ul>
                    <li><DashboardIcon /> Panel</li>
                    <li>Panel</li>
                    <li>Users</li>
                    <li>Products</li>
                    <li>Orders</li>

                </ul>
            </div>
            <div className="bottom">colors</div>
        </div>
    )
}
export default Sidebar