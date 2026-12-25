import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { load, save } from "../storage";
import { USERS, DISHES, ORDERS } from "../data/seed";
import { changeQty, cartTotals, now, orderNumber } from "../logic";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const useGo = () => {
  const navigate = useNavigate();
  return p => { navigate("/" + p); window.scrollTo(0, 0); };
};

export function AppProvider({ children }) {
  const go = useGo();
  const [users, setU] = useState(() => {
    const savedUsers = load("sd_users", USERS);
    const migratedUsers = savedUsers.map(u => u.id === 2 && u.email === "anna@mail.ru"
      ? { ...u, email: "sergey.new@mail.ru", password: "serg123" }
      : u);
    save("sd_users", migratedUsers);
    return migratedUsers;
  });
  const [dishes, setD] = useState(() => load("sd_dishes", DISHES));
  const [orders, setO] = useState(() => load("sd_orders", ORDERS));
  const [carts, setC] = useState(() => load("sd_carts", {}));
  const [meId, setMeId] = useState(() => load("sd_session", null));
  const [toast, setToast] = useState("");
  const setUsers = v => { setU(v); save("sd_users", v); };
  const setDishes = v => { setD(v); save("sd_dishes", v); };
  const setOrders = v => { setO(v); save("sd_orders", v); };
  const me = users.find(u => u.id === meId) || null;
  const cart = (me && carts[me.id]) || [];
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const setCart = items => { const next = { ...carts, [me.id]: items }; setC(next); save("sd_carts", next); };
  const notify = m => { setToast(m); setTimeout(() => setToast(""), 2400); };
  const login = u => { setMeId(u.id); save("sd_session", u.id); notify("Добро пожаловать, " + u.name.split(" ")[0] + "!"); go("menu"); };
  const logout = () => { setMeId(null); save("sd_session", null); go("menu"); };
  const needLogin = () => { notify("Войдите, чтобы заказывать"); go("login"); };
  const addToCart = dish => { if (!me) return needLogin(); setCart(changeQty(cart, dish.id, 1)); };
  const changeCart = (dishId, delta) => setCart(changeQty(cart, dishId, delta));
  const placeOrder = ({ address, comment, promo }) => {
    const t = cartTotals(cart, dishes, promo);
    const items = cart.map(i => { const d = dishes.find(x => x.id === i.dishId); return { dishId: i.dishId, title: d.title, price: d.price, qty: i.qty }; });
    const order = { id: Date.now(), userId: me.id, items, address, comment, promo: promo.trim().toUpperCase(), ...t, status: "Принят", date: now() };
    setOrders([...orders, order]); setCart([]);
    notify("Заказ " + orderNumber(order) + " принят. Готовим!");
    go("orders");
  };
  const repeatOrder = o => {
    let items = cart;
    o.items.forEach(i => { if (dishes.some(d => d.id === i.dishId)) items = changeQty(items, i.dishId, i.qty); });
    setCart(items); notify("Блюда добавлены в корзину"); go("cart");
  };
  const cancelOrder = id => { setOrders(orders.map(o => (o.id === id ? { ...o, status: "Отменён" } : o))); notify("Заказ отменён"); };
  return (
    <Ctx.Provider value={{ users, setUsers, dishes, setDishes, orders, setOrders, me, cart, cartCount, toast, notify, login, logout, addToCart, changeCart, placeOrder, repeatOrder, cancelOrder }}>
      {children}
    </Ctx.Provider>
  );
}
