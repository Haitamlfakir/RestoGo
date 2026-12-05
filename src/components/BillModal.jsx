import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../api/axios";
import { closeOrder } from "../features/orders/orderSlice";

function BillModal({order, onClose}) {
    const dispatch = useDispatch();
    const [dishes, setDishes] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        api.get("/dishes")
            .then((response) => setDishes(response.data))
            .catch((error) => setMessage("Network error: " + error.message));
    }, [])

    async function handlePay() {
        try {
            await dispatch(closeOrder(order)).unwrap();
            onClose()
        } catch (error) {
            setMessage("Error: " + error.message);
        }
    }

    return (
        <div style={{ border: "1px solid black", padding: "10px"}}>
            <h2>Bill - Table {order.tableId}</h2>

            {order.lignes.map((line) => {
                const dish = dishes.find((d) => d.id === line.dishId);
                if (!dish) {
                    return <p key={line.dishId}>Dish not found</p>
                }
                return (
                    <p key={line.dishId}>
                        {line.qte} X {dish.nom} = {line.qte * dish.prix} DH
                    </p>
                )
            })}

            <h3>Total: {order.total} DH</h3>
            <button onClick={handlePay}>Pay and close</button>
            <button onClick={onClose}>Cancel</button>
            {message && <p>{message}</p>}
        </div>
    )
}

export default BillModal;