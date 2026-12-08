import { useEffect, useMemo, useReducer, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api/axios";
import { addOrder, updateOrder } from "./orderSlice";
import OrderLine from "./OrderLine";
import { useNavigate, useParams } from "react-router-dom";
import { fetchDishes } from "../dishes/dishesSlice";

// lines = dishes of the order being built
function linesReducer(lines, action) {
    if (action.type === "load") {
        return action.lines
    }
    if (action.type === "add") {
        const exists = lines.find((l) => l.dishId === action.dishId);
        if (exists) {
            return lines.map((l) => (l.dishId === action.dishId ? { ...l, qte: l.qte + 1 } : l));
        }
        return [...lines, { dishId: action.dishId, qte: 1, remarque: "" }];
    }
    if (action.type === "increase") {
        return lines.map((l) => (l.dishId === action.dishId ? { ...l, qte: l.qte + 1 } : l));
    }
    if (action.type === "decrease") {
        return lines.map((l) => (l.dishId === action.dishId && l.qte > 1 ? { ...l, qte: l.qte - 1 } : l));
    }
    if (action.type === "remark") {
        return lines.map((l) => (l.dishId === action.dishId ? { ...l, remarque: action.remarque } : l));
    }
    if (action.type === "remove") {
        return lines.filter((l) => l.dishId !== action.dishId);
    }
    if (action.type === "reset") {
        return [];
    }
    return lines;
}

function OrderBuilder() {
    const {id} = useParams(); // exists only on /orders/:id/edit
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const dishes = useSelector((state) => state.dishes.list);
    const [lines, dispatchLine] = useReducer(linesReducer, []);
    const [tables, setTables] = useState([]);
    const [tableId, setTableId] = useState("");
    const [message, setMessage] = useState("");

    async function loadData() {
        try {
            const tablesResponse = await api.get("/tables");
            setTables(tablesResponse.data);

            if (id) {
                const orderResponse = await api.get("/orders/" + id);
                dispatchLine({ type: "load", lines: orderResponse.data.lignes });
                setTableId(orderResponse.data.tableId);
            }
        } catch (error) {
            setMessage("Network error: " + error.message )
        }
    }

    useEffect(() => {
        loadData();
    }, [id]);

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch])

    const total = useMemo(() => {
        let sum = 0;
        for (const line of lines) {
            const dish = dishes.find((d) => d.id === line.dishId);
            sum = sum + dish.prix * line.qte;
        }
        return sum;
    }, [lines, dishes])

    async function handleSubmit() {
        if (tableId === "" ) {
            setMessage("Please choose a table");
            return;
        }
        if (lines.lenght === 0) {
            setMessage("Please add at least one dish");
            return;
        }

        try {
            if (id) {
                await dispatch(updateOrder({ id: Number(id), lignes: lines, total: total})).unwrap();
                navigate("/orders/" + id)
            } else {
                const order = {
                    tableId: Number(tableId),
                    lignes: lines,
                    statut: "en cours",
                    total: total,
                    date: new Date().toISOString().slice(0, 10)
                }
                await dispatch(addOrder(order)).unwrap();
                await api.patch("/tables/" + tableId, {etat: "occupee"});
                navigate("/orders");
            }
        } catch {
            setMessage("Error: " + error.message)
        }
    }

    return (
        <div>
            <h2>{id ? "Edit orer" + id : "New order"}</h2>

            {!id && (
                <select value={tableId} onChange={(e) => setTableId(e.target.value)}>
                    <option value="">Choose a table</option>
                    {tables
                        .filter((t) => t.etat === "libre")
                        .map((t) => (
                            <option key={t.id} value={t.id}>Table {t.numero} ({t.places} places)</option>
                        ))
                    }
                </select>
            )}

            <h3>Menu</h3>
            <div className="menu">
                {dishes
                    .filter((d) => d.disponible)
                    .map((d) => (
                        <div
                            key={d.id}
                            className="dish-card"
                            onClick={() => dispatchLine({ type: "add", dishId: d.id})}
                        >
                            {d.image ? (
                                <img src={d.image} alt={d.nom} />
                            ) : (
                                <div className="no-image">No image</div>
                            )}
                            <p>{d.nom}</p>
                            <p className="dish-prix">{d.prix} DH</p>
                        </div>
                    ))
                }
            </div>

            <h3>Order</h3>
            {lines.map((line) => {
                const dish = dishes.find((d) => d.id === line.dishId);
                if (!dish) {
                    return null;
                }
                return <OrderLine 
                    key={line.dishId}
                    line={line}
                    dish={dish}
                    dispatchLine={dispatchLine}
                />
            })}

            <p>Total: {total} DH</p>
            <button onClick={handleSubmit}>Save Order</button>
            <button onClick={() => navigate("/orders")}>Cancel</button>
            {message && <p className="error">{message}</p>}
        </div>
    )
}

export default OrderBuilder