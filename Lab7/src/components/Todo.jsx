import { useEffect, useRef, useState } from "react";
export default function Todo({ id, name, completed, toggleTaskCompleted, deleteTask, editTask }) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  useEffect(() => { if (isEditing) editFieldRef.current?.focus(); }, [isEditing]);
  useEffect(() => { if (!isEditing) editButtonRef.current?.focus(); }, [isEditing]);

  function handleChange(e) { setNewName(e.target.value); }
  function handleSubmit(e) {
    e.preventDefault();
    if (newName.trim()) editTask(id, newName.trim());
    setNewName(""); setEditing(false);
  }
  function handleCancel() { setNewName(""); setEditing(false); }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <label className="todo-label" htmlFor={id}>Новое имя для «{name}»</label>
      <input id={id} className="todo-text" type="text" value={newName} onChange={handleChange} ref={editFieldRef} />
      <div className="btn-group">
        <button type="button" className="btn todo-cancel" onClick={handleCancel}>Отмена<span className="visually-hidden"> (имя «{name}»)</span></button>
        <button type="submit" className="btn todo-edit">Сохранить<span className="visually-hidden"> (имя «{name}»)</span></button>
      </div>
    </form>
  );
  const viewTemplate = (
    <div className="stack-small">
      <div className="c-cb">
        <input id={id} type="checkbox" checked={completed} onChange={() => toggleTaskCompleted(id)} />
        <label className="todo-label" htmlFor={id}>{name}</label>
      </div>
      <div className="btn-group">
        <button type="button" className="btn" onClick={() => setEditing(true)} ref={editButtonRef}>Изменить<span className="visually-hidden"> {name}</span></button>
        <button type="button" className="btn btn__danger" onClick={() => deleteTask(id)}>Удалить<span className="visually-hidden"> {name}</span></button>
      </div>
    </div>
  );
  return <li className="todo stack-small">{isEditing ? editingTemplate : viewTemplate}</li>;
}
