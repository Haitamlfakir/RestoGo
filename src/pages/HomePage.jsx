import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchOrders } from "../features/orders/orderSlice";
import api from "../api/axios";

function HomePage () {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const orders = useSelector((state) => state.orders.list);
    const [tables, setTables] = useState([]);

    useEffect(() => {
        dispatch(fetchOrders());
        api.get("/tables")
            .then((response) => setTables(response.data))
            .catch(() => setTables([]));
    }, [dispatch]);

    const today = new Date().toISOString().slice(0, 10);

    const openOrders = orders.filter((o) => o.statut !== "cloturee");
    const freeTables = tables.filter((t) => t.etat === "libre");

    let revenue = 0;
    for (const o of orders) {
        if (o.staut === "cloturee" && o.dateCloture || o.date === today) {
            revenue = revenue + o.total;
        }
    }

    return (
        <div>
            <h2>Welcome to RestoGo</h2>
            <p>Manage your menu, tables and orders in one place.</p>

            <div className="stats">
                <div className="stat-card">
                    <span className="stat-number">{openOrders.length}</span>
                    <span>Open orders</span>
                </div>
                <div className="stat-card">
                    <span className="stat-number">{freeTables.length} / {tables.length}</span>
                    <span>Free tables</span>
                </div>
                <div className="stat-card">
                    <span className="stat-number">{revenue} DH</span>
                    <span>Today's revenue</span>
                </div>
            </div>

            <div className="quick-actions">
                <button onClick={() => navigate("/orders/new")}>+ New order</button>
                <button onClick={() => navigate("/orders")}>See orders</button>
                <button onClick={() => navigate("/kitchen")}>Kitchen</button>
            </div>
        </div>
    )
}

export default HomePage;