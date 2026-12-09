import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import { deleteOrder, fetchOrders } from "../features/orders/orderSlice";
import BillModal from "../components/BillModal";
import api from "../api/axios";
import styles from "./OrderDetailPage.module.css";
import shared from "../styles/Shared.module.css";

function OrderDetailPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { list: orders, status: ordersStatus, error: ordersError } = useSelector((state) => state.orders);
    const [showBill, setShowBill] = useState(false);
    const [message, setMessage] = useState("");
    const [table, setTable] = useState(null);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const order = orders.find((o) => o.id === Number(id));
    const tableId = order?.tableId;

    useEffect(() => {
        if (tableId === undefined || tableId === null) return;

        let isActive = true;
        api.get("/tables/" + tableId)
            .then((response) => {
                if (isActive) setTable(response.data);
            })
            .catch((error) => {
                if (isActive) setMessage("Network error: " + error.message);
            });

        return () => {
            isActive = false;
        };
    }, [tableId]);

    async function handleCancel() {
        if (!window.confirm("Cancel this order?")) {
            return;
        }

        try {
            await api.patch("/tables/" + order.tableId, { etat: "libre"});
            await dispatch(deleteOrder(order.id)).unwrap();
            navigate("/orders")
        } catch (error) {
            setMessage("Error: " + error.message);            
        }
    }

    if (!order) {
        if (ordersStatus === "failed") {
            return <p className={shared.error}>Could not load orders: {ordersError}</p>;
        }
        return <p className={styles.notFound}>
            {ordersStatus === "succeeded" ? "Order not found." : "Loading order..."}
        </p>;
    }

    return (
        <section className={styles.page}>
            <h1>Order {order.id}</h1>
            <div className={styles.summary}>
            {table ? (
                <p>Table: {table.numero} ({table.places} places)</p>
            ) : (
                <p>Table: {order.tableId}</p>
            )}
            <p>Status: {{
                "en cours": "In progress",
                prete: "Ready",
                cloturee: "Closed",
            }[order.statut] || order.statut}</p>
            <p className={styles.total}>Total: {order.total} DH</p>
            </div>

            {message && <p className={shared.error} role="alert">{message}</p>}

            {order.statut !== "cloturee" && (
                <div className={styles.actions}>
                    <button onClick={() => navigate("/orders/" + order.id + "/edit")}>Edit</button>
                    <button onClick={() => setShowBill(true)}>Bill</button>
                    <button onClick={handleCancel}>Cancel order</button>
                </div>
            )}
            <div className={`${styles.actions} ${styles.backActions}`}>
                <button onClick={() => navigate("/orders")}>Back to orders</button>
            </div>

            {showBill && <BillModal order={order} onClose={() => setShowBill(false)} />}
        </section>
    )
}

export default OrderDetailPage