import { useEffect, useMemo, useReducer, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api/axios";
import { addOrder, updateOrder } from "./orderSlice";
import OrderLine from "./OrderLine";
import { useNavigate, useParams } from "react-router-dom";
import { fetchDishes } from "../dishes/dishesSlice";
import styles from "./OrderBuilder.module.css";
import shared from "../../styles/Shared.module.css";
import { getLocalDate } from "../../utils/date";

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
    return lines;
}

function OrderBuilder() {
    const {id} = useParams(); // exists only on /orders/:id/edit
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { list: dishes, status: dishesStatus, error: dishesError } = useSelector((state) => state.dishes);
    const [lines, dispatchLine] = useReducer(linesReducer, []);
    const [tables, setTables] = useState([]);
    const [tableId, setTableId] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        let isActive = true;

        async function loadData() {
            try {
                const tablesResponse = await api.get("/tables");
                if (!isActive) return;
                setTables(tablesResponse.data);

                if (id) {
                    const orderResponse = await api.get("/orders/" + id);
                    if (!isActive) return;
                    dispatchLine({ type: "load", lines: orderResponse.data.lignes });
                    setTableId(String(orderResponse.data.tableId));
                }
            } catch (error) {
                if (isActive) setMessage("Network error: " + error.message);
            }
        }

        void loadData();
        return () => {
            isActive = false;
        };
    }, [id]);

    useEffect(() => {
        if (dishesStatus === "idle") {
            dispatch(fetchDishes());
        }
    }, [dispatch, dishesStatus]);

    const total = useMemo(() => {
        let sum = 0;
        for (const line of lines) {
            const dish = dishes.find((d) => d.id === line.dishId);
            if (dish) {
                sum += (Number(dish.prix) || 0) * line.qte;
            }
        }
        return sum;
    }, [lines, dishes])

    async function handleSubmit() {
        if (tableId === "" ) {
            setMessage("Please choose a table");
            return;
        }
        if (lines.length === 0) {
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
                    date: getLocalDate()
                }
                await dispatch(addOrder(order)).unwrap();
                await api.patch("/tables/" + tableId, {etat: "occupee"});
                navigate("/orders");
            }
        } catch (error) {
            setMessage("Error: " + error.message);
        }
    }

    return (
        <div>
            <h2>{id ? "Edit order " + id : "New order"}</h2>

            {!id && (
                <select
                    className={styles.tableSelect}
                    value={tableId}
                    onChange={(e) => setTableId(e.target.value)}
                >
                    <option value="">Choose a table</option>
                    {tables
                        .filter((t) => t.etat === "libre")
                        .map((t) => (
                            <option key={t.id} value={t.id}>Table {t.numero} ({t.places} places)</option>
                        ))
                    }
                </select>
            )}

            <h3 className={styles.sectionHeading}>Menu</h3>
            {dishesStatus === "loading" && <p>Loading menu...</p>}
            {dishesStatus === "failed" && <p className={shared.error}>Could not load dishes: {dishesError}</p>}
            <div className={styles.menu}>
                {dishesStatus === "succeeded" && dishes
                    .filter((d) => d.disponible)
                    .map((d) => (
                        <div
                            key={d.id}
                            className={styles.dishCard}
                            onClick={() => dispatchLine({ type: "add", dishId: d.id})}
                        >
                            {d.image ? (
                                <img src={d.image} alt={d.nom} />
                            ) : (
                                <div className={shared.noImage}>No image</div>
                            )}
                            <p>{d.nom}</p>
                            <p className={styles.dishPrice}>{d.prix} DH</p>
                        </div>
                    ))
                }
            </div>
            {dishesStatus === "succeeded" && !dishes.some((dish) => dish.disponible) && (
                <p>No dishes are currently available.</p>
            )}

            <h3 className={styles.sectionHeading}>Order</h3>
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
            <div className={styles.actions}>
                <button onClick={handleSubmit}>Save Order</button>
                <button onClick={() => navigate("/orders")}>Cancel</button>
            </div>
            {message && <p className={shared.error}>{message}</p>}
        </div>
    )
}

export default OrderBuilder