import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../../api/axios";
import ErrorMessage from "../../components/ErrorMessage";
import Loader from "../../components/Loader";
import { updateOrder } from "../orders/orderSlice";
import { usePolling } from "../../hooks/usePolling";
import "./KitchenScreen.css";

export default function KitchenScreen() {
  const dispatch = useDispatch();
  const { orders, status, error } = usePolling();
  const [dishes, setDishes] = useState([]);
  const [dishesError, setDishesError] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [actionError, setActionError] = useState("");
  const kitchenOrders = orders.filter((order) => order.statut === "en cours");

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

  async function handleMarkReady(order) {
    setUpdatingOrderId(order.id);
    setActionError("");

    try {
      await dispatch(updateOrder({ ...order, statut: "prete" })).unwrap();
    } catch (updateError) {
      setActionError(updateError.message || "Could not update this order.");
    } finally {
      setUpdatingOrderId(null);
    }
  }

  if (status === "loading" && orders.length === 0) return <Loader />;
  if (error) return <ErrorMessage error={error} />;
  if (dishesError) return <ErrorMessage error={dishesError} />;

  return (
    <section className="kitchen-queue" aria-label="Kitchen order queue">
      <div className="kitchen-queue-heading">
        <h2>Active orders</h2>
        <span
          className="kitchen-order-count"
          aria-label={`${kitchenOrders.length} active orders`}
        >
          {kitchenOrders.length}
        </span>
      </div>

      {actionError && <ErrorMessage error={actionError} />}

      {kitchenOrders.length === 0 ? (
        <div className="kitchen-empty-state">
          <span className="kitchen-empty-icon" aria-hidden="true">
            ✓
          </span>
          <h3>All caught up</h3>
          <p>New orders will appear here automatically.</p>
        </div>
      ) : (
        <div className="kitchen-order-list">
          {kitchenOrders.map((order) => (
            <article className="kitchen-order-card" key={order.id}>
              <header className="kitchen-order-header">
                <div>
                  <p className="kitchen-order-eyebrow">Order #{order.id}</p>
                  <h3>Table {order.tableId}</h3>
                </div>
                <span className="kitchen-order-status">In preparation</span>
              </header>

              <ul className="kitchen-item-list">
                {order.lignes.map((line) => {
                  const dish = dishes.find((item) => item.id === line.dishId);

                  return (
                    <li className="kitchen-item" key={line.dishId}>
                      <div className="kitchen-item-main">
                        <span className="kitchen-item-quantity">
                          {line.qte}×
                        </span>
                        <span>{dish ? dish.nom : `Dish #${line.dishId}`}</span>
                      </div>
                      {line.remarque && (
                        <p className="kitchen-item-note">
                          Note: {line.remarque}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>

              <footer className="kitchen-order-footer">
                {order.date && <time dateTime={order.date}>{order.date}</time>}
                <button
                  className="kitchen-ready-button"
                  type="button"
                  disabled={updatingOrderId === order.id}
                  onClick={() => handleMarkReady(order)}
                >
                  {updatingOrderId === order.id ? "Updating…" : "Mark ready"}
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
