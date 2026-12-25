export default function FilterButton({ name, isPressed, setFilter }) {
  return (
    <button type="button" className="btn toggle-btn" aria-pressed={isPressed} onClick={() => setFilter(name)}>
      <span className="visually-hidden">Показать</span>
      <span>{name}</span>
      <span className="visually-hidden">задачи</span>
    </button>
  );
}
