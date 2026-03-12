
import "./home.scss"
import Sidebar from "../../comp/sidevar/sidevar.jsx"
import Navbar from "../../comp/navbar/navbar.jsx"
import Widgets from "../../comp/wigets/widgets.jsx"
import Charts from "../../comp/charts/charts.jsx"
import Featured from "../../comp/featured/featured.jsx"
import { Tab } from "@mui/material"
import Table from "../../comp/table/table.jsx"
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
                    <Charts aspect={2 / 1} title="Last 6 Months (Revenue)" />
                </div>
                <div className="listContainer-home">
                    <div className="listTitle-home">Latest Transactions</div>
                    <Table />

                </div>
            </div>
        </div>
            )}
export default Home 