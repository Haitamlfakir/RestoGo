import { Link, Route, Routes } from "react-router-dom";
import OrdersPage from "./pages/OrdersPage";
import OrderBuilder from "./features/orders/OrderBuilder";
import OrderDetailPage from "./pages/OrderDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <div>
      <nav>
        <Link to={"/orders"}>Orders</Link> | <Link to={"/orders/new"}>New Order</Link>
      </nav>

      <Routes>
        <Route path="/" element={<OrdersPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/new" element={<OrderBuilder key="new" />} />
        <Route path="/orders/:id/edit" element={<OrderBuilder key="edit" />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
