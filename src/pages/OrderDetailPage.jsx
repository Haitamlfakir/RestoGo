import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import { fetchOrders } from "../features/orders/orderSlice";
import BillModal from "../components/BillModal";

function OrderDetailPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const orders = useSelector((state) => state.orders.list);
    const [showBill, setShowBill] = useState(false);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const order = orders.find((o) => o.id === Number(id));

    if (!order) {
        return <p>Order not found or still loading...</p>
    }

    return (
        <div>
            <h2>Order {order.id}</h2>
            <p>Table: {order.tableId}</p>
            <p>Status: {order.statut}</p>
            <p>Total: {order.total}</p>

            {order.statut !== "cloturee" && (
                <>
                    <button onClick={() => navigate("/orders/" + order.id + "/edit")}>Edit</button>
                    <button onClick={() => setShowBill(true)}>Bill</button>
                </>
            )}
            <button onClick={() => navigate("/orders")}>Back to orders</button>

            {showBill && <BillModal order={order} onClose={() => setShowBill(false)} />}
        </div>
    )
}

export default OrderDetailPage