import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeOrder } from "../features/orders/orderSlice";
import { fetchDishes } from "../features/dishes/dishesSlice";
import styles from "./BillModal.module.css";
import shared from "../styles/Shared.module.css";

function BillModal({order, onClose}) {
    const dispatch = useDispatch();
    const { list: dishes, status: dishesStatus, error: dishesError } = useSelector((state) => state.dishes);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (dishesStatus === "idle") {
            dispatch(fetchDishes());
        }
    }, [dispatch, dishesStatus]);

    async function handlePay() {
        try {
            await dispatch(closeOrder(order)).unwrap();
            onClose()
        } catch (error) {
            setMessage("Error: " + error.message);
        }
    }

    return (
        <section className={styles.bill}>
            <h2>Bill - Table {order.tableId}</h2>

            {dishesStatus === "failed" ? (
                <p className={shared.error}>Could not load dishes: {dishesError}</p>
            ) : dishes.length === 0 && dishesStatus !== "succeeded" ? (
                <p>Loading bill items...</p>
            ) : (
                order.lignes.map((line) => {
                    const dish = dishes.find((item) => item.id === line.dishId);
                    if (!dish) {
                        return <p key={line.dishId}>Dish not found</p>;
                    }
                    return (
                        <p key={line.dishId}>
                            {line.qte} X {dish.nom} = {line.qte * dish.prix} DH
                        </p>
                    );
                })
            )}

            <h3 className={styles.total}>Total: {order.total} DH</h3>
            <div className={styles.actions}>
                <button
                    type="button"
                    onClick={() => window.print()}
                    disabled={dishesStatus !== "succeeded"}
                >
                    Print ticket
                </button>
                <button onClick={handlePay} disabled={order.statut !== "prete"}>Pay and close</button>
                <button onClick={onClose}>Cancel</button>
            </div>
            {message && <p className={shared.error}>{message}</p>}
        </section>
    )
}

export default BillModal;
