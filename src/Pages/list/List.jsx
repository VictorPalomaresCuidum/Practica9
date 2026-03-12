
import Sidebar from "../../comp/sidevar/sidevar"
import Navbar from "../../comp/navbar/navbar"
import "./list.scss"
import Datatable from "../../comp/datatable/datatable"
const List = () => {
    return (
        <div className="list-List">
            <Sidebar />
            <div className="listContainer-List">
                <Navbar />
                <Datatable />
            </div>
        </div>
    )
}
export default List 