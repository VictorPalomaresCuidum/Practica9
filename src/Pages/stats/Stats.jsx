import { useContext, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import Sidebar from "../../comp/sidevar/sidevar";
import Navbar from "../../comp/navbar/navbar";
import { OrdersContext } from "../../context/ordersContext";
import "./stats.scss";

const CHART_COLORS = ["#7451f8", "#9f7aea", "#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

const parseAmount = (amount) => Number(String(amount).replace(/[^\d]/g, "")) || 0;

const parseOrderDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const Stats = () => {
  const { orders } = useContext(OrdersContext);

  const stats = useMemo(() => {
    if (!orders.length) {
      return {
        monthLabel: "Sin datos",
        monthlySales: 0,
        newCustomers: 0,
        dailySales: [],
        topCustomers: [],
      };
    }

    const datedOrders = orders
      .map((order) => ({ ...order, parsedDate: parseOrderDate(order.date) }))
      .filter((order) => order.parsedDate);

    const referenceDate = datedOrders.length
      ? new Date(
          Math.max(...datedOrders.map((order) => order.parsedDate.getTime()))
        )
      : new Date();

    const monthOrders = datedOrders.filter(
      (order) =>
        order.parsedDate.getMonth() === referenceDate.getMonth() &&
        order.parsedDate.getFullYear() === referenceDate.getFullYear()
    );

    const groupedDailySales = monthOrders.reduce((acc, order) => {
      const day = order.parsedDate.getDate();
      const existingDay = acc[day] || 0;
      acc[day] = existingDay + parseAmount(order.amount);
      return acc;
    }, {});

    const topCustomers = [...new Set(monthOrders.map((order) => order.customer))].slice(0, 5);

    return {
      monthLabel: referenceDate.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      }),
      monthlySales: monthOrders.reduce((total, order) => total + parseAmount(order.amount), 0),
      newCustomers: new Set(monthOrders.map((order) => order.customer)).size,
      dailySales: Object.entries(groupedDailySales)
        .map(([day, total]) => ({ name: `Día ${day}`, value: total }))
        .sort((a, b) => Number(a.name.replace(/\D/g, "")) - Number(b.name.replace(/\D/g, ""))),
      topCustomers,
    };
  }, [orders]);

  return (
    <div className="stats-page">
      <Sidebar />
      <div className="stats-container">
        <Navbar />
        <div className="stats-content">
          <div className="stats-header">
            <div>
              <h1>Stats</h1>
              <p>Resumen de ventas y clientes del mes de {stats.monthLabel}.</p>
            </div>
          </div>

          <div className="stats-cards">
            <div className="stats-card primary">
              <span className="card-label">Ventas del mes</span>
              <strong>{formatCurrency(stats.monthlySales)}</strong>
              <p>Total acumulado de pedidos del mes actual.</p>
            </div>

            <div className="stats-card secondary">
              <span className="card-label">Clientes nuevos</span>
              <strong>{stats.newCustomers}</strong>
              <p>Clientes distintos con compras registradas este mes.</p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stats-panel chart-panel">
              <div className="panel-header">
                <h2>Ventas por día</h2>
                <span>Gráfico circular</span>
              </div>

              {stats.dailySales.length ? (
                <div className="chart-wrapper">
                  <ResponsiveContainer width="100%" height={360}>
                    <PieChart>
                      <Pie
                        data={stats.dailySales}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={120}
                        paddingAngle={4}
                        dataKey="value"
                        nameKey="name"
                      >
                        {stats.dailySales.map((entry, index) => (
                          <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(value)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="empty-stats">No hay ventas suficientes para mostrar el gráfico.</div>
              )}
            </div>

            <div className="stats-panel customers-panel">
              <div className="panel-header">
                <h2>Clientes del mes</h2>
                <span>{stats.topCustomers.length} destacados</span>
              </div>

              {stats.topCustomers.length ? (
                <div className="customers-list">
                  {stats.topCustomers.map((customer, index) => (
                    <div className="customer-item" key={customer}>
                      <div className="customer-rank">0{index + 1}</div>
                      <div className="customer-info">
                        <strong>{customer}</strong>
                        <span>Compra registrada en {stats.monthLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-stats">No hay clientes nuevos registrados este mes.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
