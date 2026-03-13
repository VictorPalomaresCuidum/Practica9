import { useContext, useState } from "react";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import { DataGrid } from "@mui/x-data-grid";
import { orderColumns, userRows, productRows } from "../../datatablesource";
import { OrdersContext } from "../../context/ordersContext";
import "./orders.scss";

const DEFAULT_ORDER_STATUS = "pedido";

const Orders = () => {
  const { orders, dispatch } = useContext(OrdersContext);
  const [showModal, setShowModal] = useState(false);

  // Modal form state
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [cart, setCart] = useState([]);
  const [method, setMethod] = useState("Cash");

  const handleAddProduct = () => {
    if (!selectedProduct) return;
    const product = productRows.find((p) => p.id === parseInt(selectedProduct));
    if (!product) return;
    const existing = cart.find((c) => c.product.id === product.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    setSelectedProduct("");
  };

  const updateQuantity = (productId, delta) => {
    setCart(
      cart
        .map((c) =>
          c.product.id === productId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const getTotal = () =>
    cart.reduce((acc, c) => {
      const price = parseInt(c.product.price.replace(/\D/g, ""), 10);
      return acc + price * c.quantity;
    }, 0);

  const resetModal = () => {
    setSelectedUser("");
    setSelectedProduct("");
    setCart([]);
    setMethod("Cash");
    setShowModal(false);
  };

  const handleSubmit = () => {
    const user = userRows.find((u) => u.id === parseInt(selectedUser));
    if (!user || cart.length === 0) return;
    const newOrder = {
      id: orders.length ? Math.max(...orders.map((order) => order.id)) + 1 : 1,
      customer: user.username,
      img: user.img,
      product: cart.map((c) => `${c.product.name} x${c.quantity}`).join(", "),
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      amount: `$${getTotal()}`,
      method,
      status: DEFAULT_ORDER_STATUS,
    };
    dispatch({ type: "ADD_ORDER", payload: newOrder });
    resetModal();
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_ORDER", payload: id });
  };

  const actionColumn = [
    {
      field: "action",
      headerName: "Action",
      width: 100,
      renderCell: (params) => (
        <div className="cellAction">
          <div
            className="deleteButton"
            onClick={() => handleDelete(params.row.id)}
          >
            Delete
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="orders-page">
      <Sidebar />
      <div className="orders-container">
        <Navbar />
        <div className="orders-datatable">
          <div className="orders-title">
            Orders
            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Add New
            </button>
          </div>
          <DataGrid
            className="datagrid"
            rows={orders}
            columns={[...orderColumns, ...actionColumn]}
            pageSize={9}
            rowsPerPageOptions={[9]}
            checkboxSelection
          />
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={resetModal}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>New Order</h2>
                <button className="close-btn" onClick={resetModal}>✕</button>
              </div>

              <div className="modal-body">
                {/* Customer */}
                <div className="form-group">
                  <label>Customer</label>
                  <select
                    value={selectedUser}
                    onChange={(e) => setSelectedUser(e.target.value)}
                  >
                    <option value="">— Select customer —</option>
                    {userRows.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.username}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Method */}
                <div className="form-group">
                  <label>Payment Method</label>
                  <select value={method} onChange={(e) => setMethod(e.target.value)}>
                    <option value="Cash">Cash</option>
                    <option value="Online">Online</option>
                    <option value="Card">Card</option>
                  </select>
                </div>

                {/* Add Product */}
                <div className="form-group">
                  <label>Add Product</label>
                  <div className="product-selector">
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                    >
                      <option value="">— Select product —</option>
                      {productRows.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.price}
                        </option>
                      ))}
                    </select>
                    <button className="add-product-btn" onClick={handleAddProduct}>
                      Add
                    </button>
                  </div>
                </div>

                {/* Cart */}
                {cart.length > 0 && (
                  <div className="cart">
                    <h4>Cart</h4>
                    {cart.map((item) => (
                      <div className="cart-item" key={item.product.id}>
                        <span className="cart-name">{item.product.name}</span>
                        <span className="cart-unit-price">{item.product.price}/u</span>
                        <div className="qty-controls">
                          <button onClick={() => updateQuantity(item.product.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, 1)}>+</button>
                        </div>
                        <span className="cart-subtotal">
                          ${parseInt(item.product.price.replace(/\D/g, ""), 10) * item.quantity}
                        </span>
                      </div>
                    ))}
                    <div className="cart-total">
                      <strong>Total</strong>
                      <strong>${getTotal()}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  className="submit-btn"
                  onClick={handleSubmit}
                  disabled={!selectedUser || cart.length === 0}
                >
                  Add Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
