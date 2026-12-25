import { FLOW, statusStep } from "../logic";

export default function Timeline({ status }) {
  if (status === "Отменён") return <p className="err">Заказ отменён</p>;
  const step = statusStep(status);
  return <div className="line">{FLOW.map((s, i) => <div key={s} className={i <= step ? "done" : ""}>{s}</div>)}</div>;
}
