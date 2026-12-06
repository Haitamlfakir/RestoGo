import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom"
import { deleteOrder, fetchOrders } from "../features/orders/orderSlice";
import BillModal from "../components/BillModal";
import api from "../api/axios";

function OrderDetailPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const orders = useSelector((state) => state.orders.list);
    const [showBill, setShowBill] = useState(false);
    const [message, setMessage] = useState("");
    const [table, setTable] = useState(null);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const order = orders.find((o) => o.id === Number(id));

    useEffect(() => {
        if (order) {
            api.get("/tables/" + order.tableId)
                .then((response) => setTable(response.data))
                .catch((error) => setMessage("Network error: " + error.message));
        }
    })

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
        return <p>Order not found or still loading...</p>
    }

    return (
        <div>
            <h2>Order {order.id}</h2>
            {table ? (
                <p>Table: {table.numero} ({table.places} places)</p>
            ) : (
                <p>Table: {order.tableId}</p>
            )}
            <p>Status: {order.statut}</p>
            <p>Total: {order.total}</p>

            {order.statut !== "cloturee" && (
                <>
                    <button onClick={() => navigate("/orders/" + order.id + "/edit")}>Edit</button>
                    <button onClick={() => setShowBill(true)}>Bill</button>
                    <button onClick={handleCancel}>Cancel order</button>
                </>
            )}
            <button onClick={() => navigate("/orders")}>Back to orders</button>

            {showBill && <BillModal order={order} onClose={() => setShowBill(false)} />}
        </div>
    )
}

export default OrderDetailPage