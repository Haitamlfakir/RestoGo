import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchOrders } from "../features/orders/orderSlice";
import { Link, useNavigate } from "react-router-dom";
import styles from "./OrdersPage.module.css";
import shared from "../styles/Shared.module.css";

function OrdersPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {list, status, error} = useSelector((state) => state.orders);

    useEffect(() => {
        dispatch(fetchOrders())
    }, [dispatch]);

    const openOrders = list.filter((o) => o.statut !== "cloturee");

    return (
        <div>
            <div className={shared.pageHeader}>
                <h2>Open orders ({openOrders.length})</h2>
                <button onClick={() => navigate("/orders/new")}>+ New Order</button>
            </div>

            {status === "loading" && <p>Loading...</p>}
            {error && <p className={shared.error}>Error: {error}</p>}
            {status === "succeeded" && openOrders.length === 0 && (
                <p className={shared.empty}>No open orders. Click "+ New order" to start</p>
            )}

            <div className={styles.ordersGrid}>
                {openOrders.map((o) => (
                    <div className={styles.orderCard} key={o.id}>
                        <div className={styles.orderTop}>
                            <span className={styles.orderTable}>Table {o.tableId}</span>
                            <span className={`${shared.badge} ${o.statut === "prete" ? shared.badgeReady : shared.badgeProgress}`}>
                                {o.statut === "prete" ? "Ready" : "In progress"}
                            </span>
                        </div>

                        <p className={styles.orderInfo}>Order #{o.id}</p>
                        <p className={styles.orderInfo}>{o.date}</p>

                        <div className={styles.orderBottom}>
                            <span className={styles.orderTotal}>{o.total} DH</span>
                            <Link to={"/orders/" + o.id} className={styles.detailsLink}>Details</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OrdersPage