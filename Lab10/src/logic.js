export const CATEGORIES = ["Пицца", "Бургеры", "Суши", "Салаты", "Десерты", "Напитки"];
export const STATUSES = ["Принят", "Готовится", "В пути", "Доставлен", "Отменён"];
export const FLOW = STATUSES.slice(0, 4);
export const PROMOS = { ПЕРВЫЙ: 10, ДРУЗЬЯМ: 15 };
export const FREE_FROM = 1500;
export const DELIVERY_FEE = 150;
export const rub = n => Number(n).toLocaleString("ru-RU") + " ₽";
export const statusStep = s => FLOW.indexOf(s);
export const orderNumber = o => "SD-" + String(o.id).padStart(6, "0").slice(-6);
export const now = () => new Date().toISOString().slice(0, 16).replace("T", " ");

export const filterDishes = (list, { q = "", category = "Все", sort = "", veg = false } = {}) => {
  const s = q.trim().toLowerCase();
  const r = list.filter(d => (category === "Все" || d.category === category) && (d.title + " " + d.description).toLowerCase().includes(s) && (!veg || d.vegetarian));
  const by = { priceAsc: (a, b) => a.price - b.price, priceDesc: (a, b) => b.price - a.price, time: (a, b) => a.minutes - b.minutes };
  return by[sort] ? [...r].sort(by[sort]) : r;
};

export const promoPercent = code => PROMOS[(code || "").trim().toUpperCase()] || 0;

export const cartTotals = (items, dishes, promo = "") => {
  const sum = items.reduce((s, i) => s + (dishes.find(d => d.id === i.dishId)?.price || 0) * i.qty, 0);
  const discount = Math.round((sum * promoPercent(promo)) / 100);
  const delivery = sum === 0 || sum - discount >= FREE_FROM ? 0 : DELIVERY_FEE;
  return { sum, discount, delivery, total: sum - discount + delivery };
};

export const changeQty = (items, dishId, delta) => {
  const found = items.find(i => i.dishId === dishId);
  if (!found) return delta > 0 ? [...items, { dishId, qty: delta }] : items;
  return items.map(i => (i.dishId === dishId ? { ...i, qty: i.qty + delta } : i)).filter(i => i.qty > 0);
};

export const popularDishes = (orders, n = 3) => {
  const count = {};
  orders.filter(o => o.status !== "Отменён").forEach(o => o.items.forEach(i => { count[i.title] = (count[i.title] || 0) + i.qty; }));
  return Object.entries(count).map(([title, qty]) => ({ title, count: qty })).sort((a, b) => b.count - a.count).slice(0, n);
};

export const stats = (users, dishes, orders) => {
  const live = orders.filter(o => o.status !== "Отменён");
  return {
    users: users.length, dishes: dishes.length, orders: orders.length,
    revenue: orders.filter(o => o.status === "Доставлен").reduce((s, o) => s + o.total, 0),
    avg: live.length ? Math.round(live.reduce((s, o) => s + o.total, 0) / live.length) : 0,
    popular: popularDishes(orders),
  };
};
