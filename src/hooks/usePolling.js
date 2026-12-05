import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../features/orders/orderSlice";

export function usePolling() {
    const dispatch = useDispatch();
    const { list: orders, status, error } = useSelector((state) => state.orders);

    useEffect(() => {
        const refreshOrders = () => dispatch(fetchOrders());

        refreshOrders();
        const timerId = setInterval(refreshOrders, 5000);

        return () => clearInterval(timerId);
    }, [dispatch]);

    return { orders, status, error };
}