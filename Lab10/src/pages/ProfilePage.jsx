import { useState } from "react";
import { useApp } from "../context/AppContext";
import { rub } from "../logic";

export default function ProfilePage() {
  const { me, users, setUsers, orders, notify } = useApp();
  const [f, setF] = useState({ name: me.name, email: me.email, phone: me.phone || "", address: me.address || "", password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const mine = orders.filter(o => o.userId === me.id && o.status !== "Отменён");
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (users.some(u => u.email === email && u.id !== me.id)) return setErr("Этот email уже занят");
    if (f.password && f.password.length < 6) return setErr("Пароль — минимум 6 символов");
    setUsers(users.map(u => (u.id === me.id ? { ...u, name: f.name.trim(), email, phone: f.phone, address: f.address, password: f.password || u.password } : u)));
    setErr(""); setF({ ...f, password: "" }); notify("Профиль сохранён");
  };
  return (
    <div className="two">
      <div className="panel">
        <h1>{me.name}</h1>
        <p className="muted">{me.email}</p>
        <div className="stats">
          <div className="stat"><span className="muted">Заказов</span><b>{mine.length}</b></div>
          <div className="stat"><span className="muted">Потрачено</span><b>{rub(mine.reduce((s, o) => s + o.total, 0))}</b></div>
        </div>
        <p className="muted small">Адрес из профиля подставляется в корзину при оформлении заказа.</p>
      </div>
      <form onSubmit={submit}>
        <h3>Мои данные</h3>
        <label>Имя<input value={f.name} onChange={set("name")} required /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <label>Телефон<input value={f.phone} onChange={set("phone")} /></label>
        <label>Адрес доставки по умолчанию<input value={f.address} onChange={set("address")} /></label>
        <label>Новый пароль (если хотите сменить)<input type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="err">{err}</div>}
        <button className="p">Сохранить</button>
      </form>
    </div>
  );
}
