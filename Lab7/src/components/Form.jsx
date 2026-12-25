import { useState } from "react";
export default function Form({ addTask }) {
  const [name, setName] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    addTask(name.trim());
    setName("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">Что нужно сделать?</label>
      </h2>
      <input type="text" id="new-todo-input" className="input input__lg" value={name}
        onChange={(e) => setName(e.target.value)} autoComplete="off" />
      <button type="submit" className="btn btn__primary btn__lg">Добавить</button>
    </form>
  );
}
