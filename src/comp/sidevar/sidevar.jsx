import "./sidevar.scss"
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsSystemDaydreamIcon from '@mui/icons-material/SettingsSystemDaydream';
import PsychologyIcon from '@mui/icons-material/Psychology';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import SettingsIcon from '@mui/icons-material/Settings';
const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="top">
                <span className="logo">VAdmin</span>
            </div>
            <hr />
            <div className="center">
                <ul>
                    <p className="title-s">MAIN</p>
                    <li> <span className="icon-slide"><DashboardIcon /></span> <span>Panel</span></li>
                    <p className="title-s">LISTS</p>
                    <li> <span className="icon-slide"><PersonIcon /></span> <span>Users</span></li>
                    <li> <span className="icon-slide"><ProductionQuantityLimitsIcon /></span> <span>Products</span></li>
                    <li> <span className="icon-slide"><BookmarkBorderIcon /></span> <span>Orders</span></li>
                    <li> <span className="icon-slide"><DeliveryDiningIcon /></span> <span>Delivery</span></li>
                        <p className="title-s">USEFUL</p>
                    <li> <span className="icon-slide"><QueryStatsIcon /></span> <span>Stats</span></li>
                    <li> <span className="icon-slide"><NotificationsIcon /></span> <span>Notifications</span></li>
                    <p className="title-s">SERVICE</p>
                    <li> <span className="icon-slide"><SettingsSystemDaydreamIcon /></span> <span>System Health</span></li>
                    <li> <span className="icon-slide"><PsychologyIcon /></span> <span>Logs</span></li>
                    <li> <span className="icon-slide"><SettingsIcon /></span> <span>Settings</span></li>
                    <p className="title-s">USER</p>
                    <li> <span className="icon-slide"><AccountCircleIcon /></span> <span>Profile</span></li>
                    <li> <span className="icon-slide"><ExitToAppIcon /></span> <span>Logout</span></li>

                </ul>
            </div>
            <div className="bottom">
                <div className="colorOption"></div>
                <div className="colorOption"></div>
            </div>
        </div>
    )
}
export default Sidebar