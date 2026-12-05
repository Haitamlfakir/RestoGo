import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { addOrder, deleteOrder, fetchOrders } from "./features/orders/orderSlice";
import OrderBuilder from "./features/orders/OrderBuilder";

function App() {
  // const dispatch = useDispatch();
  // const orders = useSelector(function (state) {
  //   return state.orders.list
  // });
  // const error = useSelector(function (state) {
  //   return state.orders.error
  // });

  // useEffect(function () {
  //   dispatch(fetchOrders());
  // }, [dispatch])

  // function handleAdd() {
  //   dispatch(addOrder({ tableId: 1, lignes: [], statut: "en cours", total: 0, date: "2026-12-05"}));
  // }

  return <OrderBuilder />
  // (
  //   <div>
  //     <button onClick={handleAdd}>Add test order</button>
  //     {error && <p>Error: {error}</p>}
  //     <ul>
  //       {orders.map(function (o) {
  //         return (
  //           <li key={o.id}>
  //             Order {o.id} - table {o.tableId} - {o.statut}
  //             <button onClick={() => dispatch(deleteOrder(o.id))}>Delete</button>
  //           </li>
  //         )
  //       })}
  //     </ul>
  //   </div>
  // )
}

export default App
