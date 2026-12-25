import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Header from "./components/Header";
import Protected from "./components/Protected";
import MenuPage from "./pages/MenuPage";
import AuthPage from "./pages/AuthPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const { toast } = useApp();
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/menu" replace />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/cart" element={<Protected><CartPage /></Protected>} />
          <Route path="/orders" element={<Protected><OrdersPage /></Protected>} />
          <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
          <Route path="/admin" element={<Protected admin><AdminPage /></Protected>} />
          <Route path="*" element={<Navigate to="/menu" replace />} />
        </Routes>
      </main>
      <footer className="foot">© 2026 Сытный двор · Доставка еды · Бесплатно от 1 500 ₽ · Время доставки ориентировочное</footer>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
