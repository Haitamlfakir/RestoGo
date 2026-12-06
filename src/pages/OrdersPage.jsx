import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchOrders } from "../features/orders/orderSlice";
import { Link, useNavigate } from "react-router-dom";

function OrdersPage() {
    const dispatch = useDispatch();
    const {list, status, error} = useSelector((state) => state.orders);

    useEffect(() => {
        dispatch(fetchOrders())
    }, [dispatch]);

    const navigate = useNavigate();

    return (
        <div>
            <h2>Open orders</h2>
            <button onClick={() => navigate("/orders/new")}>+ New order</button>
            {status === "loading" && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}

            {list
                .filter((o) => o.statut !== "cloturee")
                .map((o) => (
                    <div className="order/card" key={o.id}>
                        Order {o.id} - Table {o.tableId} - {o.total} DH - {o.statut} {""}
                        <Link to={"/orders/" + o.id}>Details</Link>
                    </div>
                ))
            }
        </div>
    )
}

export default OrdersPage