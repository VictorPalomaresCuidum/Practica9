
import Sidebar from "../../comp/sidevar/sidevar"
import Navbar from "../../comp/navbar/navbar"
import "./list.scss"
import Datatable from "../../comp/datatable/datatable"
import { userColumns, userRows } from "../../datatablesource"

const List = ({ columns = userColumns, rows = userRows }) => {
    return (
        <div className="list-List">
            <Sidebar />
            <div className="listContainer-List">
                <Navbar />
                <Datatable columns={columns} rows={rows} />
            </div>
        </div>
    )
}
export default List 