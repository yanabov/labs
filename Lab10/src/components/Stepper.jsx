export default function Stepper({ qty, onChange }) {
  return (
    <span className="stepper">
      <button onClick={() => onChange(-1)} aria-label="Меньше">−</button>
      <b>{qty}</b>
      <button onClick={() => onChange(1)} aria-label="Больше">+</button>
    </span>
  );
}
