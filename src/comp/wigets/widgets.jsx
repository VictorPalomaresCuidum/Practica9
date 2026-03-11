import "./widgets.scss"
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

const Widgets = () => {
    return (
        <div className="widgets">
            <div className="widget">
                <div className="left">
                    <span className="title">USERS</span>
                    <span className="counter">1,234</span>
                    <span className="link">See all users</span>
                </div>

                <div className="right">
                    <div className="percentage positive">
                        <KeyboardArrowUpIcon />
                        20%
                    </div>
                    <PersonOutlineIcon className="icon" />
                </div>
            </div>
        </div>
    )
}
export default Widgets