import "./navbar.scss"
import SearchIcon from '@mui/icons-material/Search';
import LanguageIcon from '@mui/icons-material/Language';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ListIcon from '@mui/icons-material/List';
const Navbar = () => {
    return (
        <div className="navbar">
             <div className="search">
                <input type="text" placeholder="Search..." />
                <icon><SearchIcon /></icon>
             </div>
             <div className="items">
                <icon><LanguageIcon className="icon-nav"/><p>English</p></icon>
                <icon><DarkModeIcon className="icon-nav"/></icon>
                <icon><FullscreenExitIcon className="icon-nav"/></icon>
                <icon><NotificationsNoneIcon className="icon-nav"/><span>1</span></icon>
                <icon><ChatBubbleOutlineIcon className="icon-nav"/><span>2</span></icon>
                <icon><ListIcon className="icon-nav"/></icon>
                <img src="https://images.pexels.com/photos/941693/pexels-photo-941693.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500" alt="" className="avatar" />
             </div>
        </div>
    )
}
export default Navbar