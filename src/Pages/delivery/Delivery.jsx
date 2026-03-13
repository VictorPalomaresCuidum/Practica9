import { useContext } from "react";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import { OrdersContext } from "../../context/ordersContext";
import "./delivery.scss";

const DELIVERY_COLUMNS = [
  {
    key: "pedido",
    title: "Pedidos",
    emptyMessage: "No hay pedidos pendientes.",
  },
  {
    key: "en reparto",
    title: "En reparto",
    emptyMessage: "No hay pedidos en reparto.",
  },
  {
    key: "entregado",
    title: "Entregados",
    emptyMessage: "No hay pedidos entregados.",
  },
];

const statusClassName = (status) => status.replace(/\s+/g, "-").toLowerCase();

const nextStatusLabel = {
  pedido: "Pasar a reparto",
  "en reparto": "Marcar entregado",
};

const nextStatusValue = {
  pedido: "en reparto",
  "en reparto": "entregado",
};

const Delivery = () => {
  const { orders, dispatch } = useContext(OrdersContext);

  const handleStatusChange = (id, status) => {
    dispatch({
      type: "UPDATE_ORDER_STATUS",
      payload: { id, status },
    });
  };

  return (
    <div className="delivery-page">
      <Sidebar />
      <div className="delivery-container">
        <Navbar />
        <div className="delivery-content">
          <div className="delivery-title">Delivery</div>
          <div className="delivery-board">
            {DELIVERY_COLUMNS.map((column) => {
              const filteredOrders = orders.filter((order) => order.status === column.key);

              return (
                <div className="delivery-column" key={column.key}>
                  <div className="column-header">
                    <h3>{column.title}</h3>
                    <span>{filteredOrders.length}</span>
                  </div>

                  <div className="column-body">
                    {filteredOrders.length === 0 ? (
                      <div className="empty-column">{column.emptyMessage}</div>
                    ) : (
                      filteredOrders.map((order) => (
                        <div className="delivery-card" key={order.id}>
                          <div className="card-top">
                            <div className="customer-info">
                              <img src={order.img} alt={order.customer} />
                              <div>
                                <h4>{order.customer}</h4>
                                <p>{order.date}</p>
                              </div>
                            </div>
                            <span className={`status-badge ${statusClassName(order.status)}`}>
                              {order.status}
                            </span>
                          </div>

                          <div className="card-details">
                            <p>
                              <strong>Pedido:</strong> {order.product}
                            </p>
                            <p>
                              <strong>Método:</strong> {order.method}
                            </p>
                            <p>
                              <strong>Total:</strong> {order.amount}
                            </p>
                          </div>

                          <div className="card-actions">
                            {nextStatusValue[order.status] ? (
                              <button
                                className="progress-btn"
                                onClick={() => handleStatusChange(order.id, nextStatusValue[order.status])}
                              >
                                {nextStatusLabel[order.status]}
                              </button>
                            ) : (
                              <div className="done-label">Entrega completada</div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
