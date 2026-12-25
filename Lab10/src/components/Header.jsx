import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

const ICONS = {"menu": "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", "cart": "M3 4h2l2.4 11h10.2L20 8H6.2M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z", "orders": "M6 3h12a1 1 0 011 1v17l-3-2-3 2-3-2-3 2-1-1V4a1 1 0 011-1zM9 8h6M9 12h6", "profile": "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0", "login": "M10 17l5-5-5-5M15 12H3M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4", "register": "M12 5v14M5 12h14", "admin": "M4 6h16M4 12h16M4 18h16"};
const TABS = {"guest": [["menu", "Меню"], ["login", "Войти"], ["register", "Регистрация"]], "user": [["menu", "Меню"], ["cart", "Корзина"], ["orders", "Заказы"], ["profile", "Профиль"]], "admin": [["admin", "Кухня"]]};
const Icon = ({ name }) => (
  <svg className="ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name] || ICONS.profile} /></svg>
);

export default function Header() {
  const { me, logout, cartCount = 0 } = useApp();
  const tabs = !me ? TABS.guest : me.role === "admin" ? [...TABS.user, ...TABS.admin] : TABS.user;
  const mark = k => (k === "cart" && cartCount > 0 ? <i className="bdg">{cartCount}</i> : null);
  return (
    <>
      <header>
        <div className="bar">
          <div className="logo"><span className="plate" />Сытный двор</div>
          <nav className="top-nav">
            {tabs.map(([k, t]) => <NavLink key={k} to={"/" + k} className={({ isActive }) => "btn" + (isActive ? " on" : "")}>{t}{mark(k)}</NavLink>)}
            {me && <button onClick={logout}>Выйти</button>}
          </nav>
          {me && <button className="mini logout-m" onClick={logout}>Выйти</button>}
        </div>
      </header>
      <nav className="tabbar" aria-label="Основное меню">
        {tabs.map(([k, t]) => (
          <NavLink key={k} to={"/" + k} className={({ isActive }) => "tab" + (isActive ? " active" : "")}>
            <Icon name={k} /><span>{t === "Регистрация" ? "Создать" : t}</span>{mark(k)}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
