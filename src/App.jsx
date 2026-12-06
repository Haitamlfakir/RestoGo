import { Link, Route, Routes } from "react-router-dom";
import OrdersPage from "./pages/OrdersPage";
import OrderBuilder from "./features/orders/OrderBuilder";
import OrderDetailPage from "./pages/OrderDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navbar from "./components/Navbar";
import KitchenPage from "./pages/KitchenPage";
import HomePage from "./pages/HomePage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  return (
    <div>
      <nav>
        <Navbar />
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/new" element={<OrderBuilder key="new" />} />
        <Route path="/orders/:id/edit" element={<OrderBuilder key="edit" />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
