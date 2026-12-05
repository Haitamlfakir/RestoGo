import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { addOrder, deleteOrder, fetchOrders } from "./features/orders/orderSlice";
import OrderBuilder from "./features/orders/OrderBuilder";
import BillModal from "./components/BillModal";

function App() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.list);
  const [selected, setSelected] = useState(null);

  useEffect(function () {
    dispatch(fetchOrders());
  }, [dispatch])

  function handleAdd() {
    dispatch(addOrder({ tableId: 1, lignes: [], statut: "en cours", total: 0, date: "2026-12-05"}));
  }

  return (
    <div>
      <OrderBuilder />

      <h2>Open orders</h2>
      {orders
        .filter((o) => o.statut !== "cloturee")
        .map((o) => (
          <p key={o.id}>
            Order {o.id} - Table {o.tableId} - {o.total} DH
            <button onClick={() => setSelected(o)}>Bill</button>
          </p>
        ))
      }

      {selected && <BillModal order={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

export default App
