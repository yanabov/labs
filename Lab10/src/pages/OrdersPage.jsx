import { useApp, useGo } from "../context/AppContext";
import Timeline from "../components/Timeline";
import { orderNumber, rub } from "../logic";

export default function OrdersPage() {
  const { me, orders, cancelOrder, repeatOrder } = useApp();
  const go = useGo();
  const mine = orders.filter(o => o.userId === me.id).sort((a, b) => b.id - a.id);
  return (
    <>
      <h1>Мои заказы</h1>
      {!mine.length && <><p className="muted">Вы ещё ничего не заказывали.</p><button className="p" onClick={() => go("menu")}>В меню</button></>}
      <div className="grid">
        {mine.map(o => (
          <div className="card" key={o.id}>
            <div className="row between"><b>{orderNumber(o)}</b><span className={"st st-" + o.status.split(" ")[0]}>{o.status}</span></div>
            <p className="muted small">{o.date} · {o.address}</p>
            <ul className="items">{o.items.map(i => <li key={i.dishId}>{i.title} × {i.qty}</li>)}</ul>
            <Timeline status={o.status} />
            <div className="row between"><span className="price">{rub(o.total)}</span>
              <span className="row"><button onClick={() => repeatOrder(o)}>Повторить</button>{o.status === "Принят" && <button className="danger" onClick={() => cancelOrder(o.id)}>Отменить</button>}</span></div>
          </div>
        ))}
      </div>
    </>
  );
}
