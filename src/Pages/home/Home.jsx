
import "./home.scss"
import Sidebar from "../../comp/sidevar/sidevar.jsx"
import Navbar from "../../comp/navbar/navbar.jsx"
import Widgets from "../../comp/wigets/widgets.jsx"
const Home = () => {
    return (
        <div className="home">
            <Sidebar />
            <div className="homeContainer">
                <Navbar />
                <div className="widgets">
                    <Widgets />
                    <Widgets />
                    <Widgets />
                    <Widgets />
                </div>
            </div>
        </div>
            )}
            export default Home 