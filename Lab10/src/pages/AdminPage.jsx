import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, STATUSES, stats, orderNumber, rub } from "../logic";

export default function AdminPage() {
  const { me, users, setUsers, dishes, setDishes, orders, setOrders, notify } = useApp();
  const [tab, setTab] = useState("stats");
  const blank = { title: "", category: CATEGORIES[0], price: "", weight: "", minutes: "", vegetarian: false, description: "" };
  const [n, setN] = useState(blank);
  const [edit, setEdit] = useState(null);
  const st = stats(users, dishes, orders);
  const upd = (id, p) => setUsers(users.map(u => (u.id === id ? { ...u, ...p } : u)));
  const delUser = id => {
    if (id === me.id) return notify("Себя удалить нельзя");
    if (!confirm("Удалить пользователя вместе с его заказами?")) return;
    setUsers(users.filter(u => u.id !== id));
    setOrders(orders.filter(o => o.userId !== id));
  };
  const saveDish = e => {
    e.preventDefault();
    const d = { title: n.title.trim(), category: n.category, price: +n.price, weight: n.weight.trim(), minutes: +n.minutes, vegetarian: n.vegetarian, description: n.description.trim() };
    setDishes(edit ? dishes.map(x => (x.id === edit ? { ...x, ...d } : x)) : [...dishes, { ...d, id: Date.now() }]);
    notify(edit ? "Блюдо обновлено" : "Блюдо добавлено в меню");
    setN(blank); setEdit(null);
  };
  return (
    <>
      <h1>Кухня</h1>
      <div className="row filters">
        {[["stats", "Обзор"], ["menu", "Меню"], ["orders", "Заказы"], ["users", "Пользователи"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}
      </div>
      {tab === "stats" && (
        <>
          <div className="stats">
            {[["Заказов", st.orders], ["Выручка", rub(st.revenue)], ["Средний чек", rub(st.avg)], ["Блюд в меню", st.dishes], ["Пользователей", st.users]].map(([t, v]) => <div className="stat" key={t}><span className="muted">{t}</span><b>{v}</b></div>)}
          </div>
          <div className="panel"><h3>Чаще всего заказывают</h3>
            {!st.popular.length && <p className="muted">Заказов пока нет.</p>}
            {st.popular.map((p, i) => <div key={p.title} className="row between top"><span>{i + 1}. {p.title}</span><b>{p.count} шт.</b></div>)}
          </div>
        </>
      )}
      {tab === "menu" && (
        <div className="two">
          <form onSubmit={saveDish}>
            <h3>{edit ? "Правка блюда" : "Новое блюдо"}</h3>
            <label>Название<input value={n.title} onChange={e => setN({ ...n, title: e.target.value })} required /></label>
            <label>Категория<select value={n.category} onChange={e => setN({ ...n, category: e.target.value })}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
            <div className="field-row">
              <label>Цена, ₽<input type="number" min="0" value={n.price} onChange={e => setN({ ...n, price: e.target.value })} required /></label>
              <label>Вес или объём<input value={n.weight} onChange={e => setN({ ...n, weight: e.target.value })} placeholder="300 г" required /></label>
              <label>Готовка, мин<input type="number" min="0" value={n.minutes} onChange={e => setN({ ...n, minutes: e.target.value })} required /></label>
            </div>
            <label className="check"><input type="checkbox" checked={n.vegetarian} onChange={e => setN({ ...n, vegetarian: e.target.checked })} /> Вегетарианское блюдо</label>
            <label>Описание<textarea rows="3" value={n.description} onChange={e => setN({ ...n, description: e.target.value })} required /></label>
            <div className="row"><button className="p">{edit ? "Сохранить" : "Добавить"}</button>{edit && <button type="button" onClick={() => { setEdit(null); setN(blank); }}>Отмена</button>}</div>
          </form>
          <div>
            <h3>Всё меню ({dishes.length})</h3>
            {dishes.map(d => (
              <div key={d.id} className="row between" style={{ marginBottom: 6 }}>
                <span>{d.title} <span className="muted">· {rub(d.price)}</span></span>
                <span className="row"><button className="mini" onClick={() => { setEdit(d.id); setN({ ...d, price: String(d.price), minutes: String(d.minutes) }); }}>Править</button><button className="mini" onClick={() => setDishes(dishes.filter(x => x.id !== d.id))}>✕</button></span>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "orders" && (
        <div className="panel scroll"><table>
          <thead><tr><th>Номер</th><th>Клиент</th><th>Сумма</th><th>Дата</th><th>Статус</th></tr></thead>
          <tbody>{[...orders].sort((a, b) => b.id - a.id).map(o => (
            <tr key={o.id}>
              <td>{orderNumber(o)}</td><td>{users.find(u => u.id === o.userId)?.name}</td><td>{rub(o.total)}</td><td>{o.date}</td>
              <td><select value={o.status} onChange={e => setOrders(orders.map(x => (x.id === o.id ? { ...x, status: e.target.value } : x)))}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></td>
            </tr>
          ))}</tbody>
        </table>{!orders.length && <p className="muted">Заказов нет.</p>}</div>
      )}
      {tab === "users" && (
        <div className="panel scroll"><table>
          <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th></th></tr></thead>
          <tbody>{users.map(u => (
            <tr key={u.id}>
              <td><input value={u.name} onChange={e => upd(u.id, { name: e.target.value })} /></td>
              <td><input value={u.email} onChange={e => upd(u.id, { email: e.target.value })} /></td>
              <td><select value={u.role} onChange={e => upd(u.id, { role: e.target.value })}><option value="user">клиент</option><option value="admin">администратор</option></select></td>
              <td><button className="danger" onClick={() => delUser(u.id)}>Удалить</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
