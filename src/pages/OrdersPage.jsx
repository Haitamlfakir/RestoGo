import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchOrders } from "../features/orders/orderSlice";
import { Link, useNavigate } from "react-router-dom";

function OrdersPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {list, status, error} = useSelector((state) => state.orders);

    useEffect(() => {
        dispatch(fetchOrders())
    }, [dispatch]);

    const openOrders = list.filter((o) => o.statut !== "cloturee");

    function countDishes(order) {
        let count = 0;
        for (const line of order.lignes) {
            count = count + line.qte;
        }
        return count;
    }

    return (
        <div>
            <div className="page-header">
                <h2>Open orders ({openOrders.length})</h2>
                <button onClick={() => navigate("/orders/new")}>+ New Order</button>
            </div>

            {status === "loading" && <p>Loading...</p>}
            {error && <p className="error">Error: {error}</p>}
            {status === "succeeded" && openOrders.length === 0 && (
                <p className="empty">No open orders. Click "+ New order" to start</p>
            )}

            <div className="orders-grid">
                {openOrders.map((o) => (
                    <div className="order-card" key={o.id}>
                        <div className="order-top">
                            <span className="order-table">Table {o.tableId}</span>
                            <span className={o.staut === "pret" ? "badge badge-ready" : "badge badge-progress"}>
                                {o.staut}
                            </span>
                        </div>

                        <p className="order-info">Order #{o.id}</p>
                        <p className="order-info">{o.date}</p>

                        <div className="order-bottom">
                            <span className="order-total">{o.total} DH</span>
                            <Link to={"/orders/" + o.id} className="details-link">Details</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OrdersPage