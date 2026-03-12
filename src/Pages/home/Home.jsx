
import "./home.scss"
import Sidebar from "../../comp/sidevar/sidevar.jsx"
import Navbar from "../../comp/navbar/navbar.jsx"
import Widgets from "../../comp/wigets/widgets.jsx"
import Charts from "../../comp/charts/charts.jsx"
import Featured from "../../comp/featured/featured.jsx"
const Home = () => {
    return (
        <div className="home">
            <Sidebar />
            <div className="homeContainer">
                <Navbar />
                <div className="widgets">
                    <Widgets type="user" />
                    <Widgets type="order" />
                    <Widgets type="earning" />
                    <Widgets type="balance" />
                </div>
                <div className="chats">
                    <Featured />
                    <Charts />
                </div>
                <div className="listContainer">
                    <div className="listTitle">Latest Transactions</div>
                    
                </div>
            </div>
        </div>
            )}
export default Home 