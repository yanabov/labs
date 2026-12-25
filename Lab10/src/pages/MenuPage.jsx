import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import Stepper from "../components/Stepper";
import { CATEGORIES, FREE_FROM, filterDishes, rub } from "../logic";

export default function MenuPage() {
  const { dishes, cart, me, addToCart, changeCart } = useApp();
  const go = useGo();
  const [f, setF] = useState({ q: "", category: "Все", sort: "", veg: false });
  const list = filterDishes(dishes, f);
  return (
    <>
      <section className="hero">
        <div>
          <h1>Горячее — к вашей двери за 40 минут</h1>
          <p>Пицца, бургеры, суши и домашние десерты. Доставка бесплатна от {rub(FREE_FROM)}, а по промокоду ПЕРВЫЙ первый заказ дешевле на 10%.</p>
          <input className="hero-search" placeholder="Что хотите съесть? Например, «сыр»" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
          {!me && <div className="row"><button className="p" onClick={() => go("register")}>Создать аккаунт</button><button onClick={() => go("login")}>Войти</button></div>}
        </div>
        <div className="hero-art" aria-hidden="true" />
      </section>
      <h2>Меню</h2>
      <div className="row filters">
        {["Все", ...CATEGORIES].map(c => <button key={c} className={"chip" + (f.category === c ? " on" : "")} onClick={() => setF({ ...f, category: c })}>{c}</button>)}
      </div>
      <div className="row filters">
        <select value={f.sort} onChange={e => setF({ ...f, sort: e.target.value })}>
          <option value="">Как в меню</option><option value="priceAsc">Сначала дешёвые</option><option value="priceDesc">Сначала дорогие</option><option value="time">Сначала быстрые</option>
        </select>
        <label className="check"><input type="checkbox" checked={f.veg} onChange={e => setF({ ...f, veg: e.target.checked })} /> Вегетарианское</label>
        <span className="muted">Найдено: {list.length}</span>
      </div>
      <div className="grid">
        {list.map(d => {
          const qty = cart.find(i => i.dishId === d.id)?.qty || 0;
          return (
            <div className="card" key={d.id}>
              <div className="row between"><span className="tag">{d.category}</span>{d.vegetarian && <span className="veg">вегетарианское</span>}</div>
              <h3>{d.title}</h3>
              <p className="muted">{d.description}</p>
              <p className="meta">{d.weight} · готовим {d.minutes} мин</p>
              <div className="row between">
                <span className="price">{rub(d.price)}</span>
                {qty ? <Stepper qty={qty} onChange={delta => changeCart(d.id, delta)} /> : <button className="p" onClick={() => addToCart(d)}>В корзину</button>}
              </div>
            </div>
          );
        })}
      </div>
      {!list.length && <p className="muted">По таким условиям ничего нет. Попробуйте убрать фильтр.</p>}
    </>
  );
}
