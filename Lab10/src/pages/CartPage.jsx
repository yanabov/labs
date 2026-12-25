import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import Stepper from "../components/Stepper";
import { cartTotals, promoPercent, rub, FREE_FROM } from "../logic";

export default function CartPage() {
  const { me, cart, dishes, changeCart, placeOrder } = useApp();
  const go = useGo();
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState("");
  const [address, setAddress] = useState(me.address || "");
  const [comment, setComment] = useState("");
  const [err, setErr] = useState("");
  const t = cartTotals(cart, dishes, applied);
  const apply = () => { setApplied(promo); setErr(promo && !promoPercent(promo) ? "Такого промокода нет" : ""); };
  const submit = e => {
    e.preventDefault();
    if (address.trim().length < 5) return setErr("Укажите адрес доставки");
    placeOrder({ address: address.trim(), comment: comment.trim(), promo: applied });
  };
  if (!cart.length) return <div className="panel"><h1>В корзине пусто</h1><p className="muted">Загляните в меню — там есть что поесть.</p><button className="p" onClick={() => go("menu")}>Перейти в меню</button></div>;
  return (
    <div className="two">
      <div className="panel">
        <h1>Корзина</h1>
        {cart.map(i => {
          const d = dishes.find(x => x.id === i.dishId);
          return d && <div className="crow" key={i.dishId}><span>{d.title}<br /><span className="muted">{rub(d.price)}</span></span><Stepper qty={i.qty} onChange={delta => changeCart(i.dishId, delta)} /><b>{rub(d.price * i.qty)}</b></div>;
        })}
        <div className="row" style={{ marginTop: 14 }}>
          <input style={{ flex: 1 }} placeholder="Промокод" value={promo} onChange={e => setPromo(e.target.value)} />
          <button onClick={apply}>Применить</button>
        </div>
        {applied && promoPercent(applied) > 0 && <p className="ok">Промокод применён: скидка {promoPercent(applied)}%</p>}
      </div>
      <form onSubmit={submit}>
        <h3>Куда привезти</h3>
        <label>Адрес доставки<input value={address} onChange={e => setAddress(e.target.value)} placeholder="Улица, дом, квартира" /></label>
        <label>Комментарий курьеру<textarea rows="2" value={comment} onChange={e => setComment(e.target.value)} /></label>
        <div className="panel">
          <div className="sum"><span>Блюда</span><span>{rub(t.sum)}</span></div>
          {t.discount > 0 && <div className="sum"><span>Скидка</span><span>−{rub(t.discount)}</span></div>}
          <div className="sum"><span>Доставка</span><span>{t.delivery ? rub(t.delivery) : "бесплатно"}</span></div>
          {t.delivery > 0 && <p className="muted small">До бесплатной доставки: {rub(FREE_FROM - (t.sum - t.discount))}</p>}
          <div className="sum big"><span>Итого</span><span>{rub(t.total)}</span></div>
        </div>
        {err && <div className="err">{err}</div>}
        <button className="p">Оформить заказ</button>
      </form>
    </div>
  );
}
