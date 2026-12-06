import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api/axios";
import ErrorMessage from "../../components/ErrorMessage";
import Loader from "../../components/Loader";
import { fetchOrders } from "../orders/orderSlice";
import "./DailyReport.css";

function getLocalDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatCurrency(value) {
  return `${new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
  }).format(value)} DH`;
}

export default function DailyReport() {
  const dispatch = useDispatch();
  const { list: orders, status, error } = useSelector((state) => state.orders);
  const [selectedDate, setSelectedDate] = useState(getLocalDate);
  const [dishes, setDishes] = useState([]);
  const [dishesError, setDishesError] = useState("");

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  useEffect(() => {
    let isMounted = true;

    api
      .get("/dishes")
      .then((response) => {
        if (isMounted) setDishes(response.data);
      })
      .catch((requestError) => {
        if (isMounted) setDishesError(requestError.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const report = useMemo(() => {
    const closedOrders = orders.filter(
      (order) => order.date === selectedDate && order.statut === "cloturee",
    );
    const revenue = closedOrders.reduce(
      (total, order) => total + (Number(order.total) || 0),
      0,
    );
    const dishQuantities = {};

    for (const order of closedOrders) {
      for (const line of order.lignes || []) {
        const quantity = Number(line.qte) || 0;
        dishQuantities[line.dishId] =
          (dishQuantities[line.dishId] || 0) + quantity;
      }
    }

    const bestSellingDishes = Object.entries(dishQuantities)
      .map(([dishId, quantity]) => ({ dishId: Number(dishId), quantity }))
      .sort((left, right) => right.quantity - left.quantity);

    return {
      closedOrders,
      revenue,
      averageOrder: closedOrders.length ? revenue / closedOrders.length : 0,
      bestSellingDishes,
    };
  }, [orders, selectedDate]);

  if (status === "loading" && orders.length === 0) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <section className="daily-report" aria-label="Daily sales report">
      <div className="daily-report-toolbar">
        <label htmlFor="daily-report-date">Report date</label>
        <input
          id="daily-report-date"
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        />
      </div>

      <div className="daily-report-metrics">
        <article className="daily-report-metric">
          <h2>Revenue</h2>
          <p>{formatCurrency(report.revenue)}</p>
        </article>
        <article className="daily-report-metric">
          <h2>Closed orders</h2>
          <p>{report.closedOrders.length}</p>
        </article>
        <article className="daily-report-metric">
          <h2>Average order</h2>
          <p>{formatCurrency(report.averageOrder)}</p>
        </article>
      </div>

      <div className="daily-report-orders">
        <h2>Closed orders</h2>
        {report.closedOrders.length === 0 ? (
          <p className="daily-report-empty">No closed orders for this date.</p>
        ) : (
          <div className="daily-report-table-wrapper">
            <table className="daily-report-table">
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Table</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {report.closedOrders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.tableId}</td>
                    <td>{formatCurrency(Number(order.total) || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="daily-report-orders">
        <h2>Best-selling dishes</h2>
        {dishesError ? (
          <ErrorMessage error={dishesError} />
        ) : report.bestSellingDishes.length === 0 ? (
          <p className="daily-report-empty">No dish sales for this date.</p>
        ) : (
          <div className="daily-report-table-wrapper">
            <table className="daily-report-table">
              <thead>
                <tr>
                  <th scope="col">Dish</th>
                  <th scope="col">Quantity sold</th>
                </tr>
              </thead>
              <tbody>
                {report.bestSellingDishes.map(({ dishId, quantity }) => {
                  const dish = dishes.find((item) => item.id === dishId);

                  return (
                    <tr key={dishId}>
                      <td>{dish ? dish.nom : `Dish #${dishId}`}</td>
                      <td>{quantity}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
