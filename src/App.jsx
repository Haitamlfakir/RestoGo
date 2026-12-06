import { Link, Route, Routes } from "react-router-dom";
import OrdersPage from "./pages/OrdersPage";
import OrderBuilder from "./features/orders/OrderBuilder";
import OrderDetailPage from "./pages/OrderDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <nav>
        <Navbar />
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
