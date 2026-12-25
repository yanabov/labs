import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import { validateRegister, findUser } from "../validation";

export default function AuthPage({ mode }) {
  const { users, setUsers, login: onLogin } = useApp();
  const go = useGo();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (mode === "login") {
      const u = findUser(users, email, f.password);
      return u ? onLogin(u) : setErr("Неверный email или пароль");
    }
    const v = validateRegister({ ...f, email }, users);
    if (v) return setErr(v);
    const u = { id: Date.now(), name: f.name.trim(), email, password: f.password, role: "user", about: "" };
    setUsers([...users, u]);
    onLogin(u);
  };
  return (
    <div className="two">
      <div className="card">
        <h1>{mode === "login" ? "Вход" : "Регистрация"}</h1>
        <form onSubmit={submit}>
          {mode === "register" && <label>Имя<input value={f.name} onChange={set("name")} /></label>}
          <label>Email<input type="email" value={f.email} onChange={set("email")} /></label>
          <label>Пароль<input type="password" value={f.password} onChange={set("password")} /></label>
          {err && <div className="err">{err}</div>}
          <button className="p">{mode === "login" ? "Войти" : "Создать аккаунт"}</button>
          <button type="button" onClick={() => go(mode === "login" ? "register" : "login")}>{mode === "login" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Вход"}</button>
        </form>
      </div>
      <div className="card"><h3>Демо-доступ</h3><p className="muted">Админ: admin@mail.ru / admin123<br />Пользователь: sergey.new@mail.ru / serg123</p></div>
    </div>
  );
}
