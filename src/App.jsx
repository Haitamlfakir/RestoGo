import { Route, Routes } from "react-router-dom";
import styles from "./App.module.css";
import OrdersPage from "./pages/OrdersPage";
import OrderBuilder from "./features/orders/OrderBuilder";
import OrderDetailPage from "./pages/OrderDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navbar from "./components/Navbar";
import KitchenPage from "./pages/KitchenPage";
import HomePage from "./pages/HomePage";
import ReportsPage from "./pages/ReportsPage";
import MenuManager from "./features/dishes/MenuManager";
import TableGrid from "./features/tables/TableGrid";

function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <div className={styles.content}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/new" element={<OrderBuilder key="new" />} />
          <Route path="/orders/:id/edit" element={<OrderBuilder key="edit" />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/menu" element={<MenuManager />} />
          <Route path="/tables" element={<TableGrid />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
