import { useState, useEffect, useRef } from "react";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";

const FILTERS = {
  All: (task) => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
};
const FILTER_NAMES = Object.keys(FILTERS);

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("react-todo-tasks")) || []; }
    catch { return []; }
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => { localStorage.setItem("react-todo-tasks", JSON.stringify(tasks)); }, [tasks]);

  const toggleTaskCompleted = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const editTask = (id, newName) => setTasks(tasks.map(t => t.id === id ? { ...t, name: newName } : t));
  const addTask = (name) => setTasks([...tasks, { id: `todo-${Date.now()}`, name, completed: false }]);

  const tasksList = tasks.filter(FILTERS[filter]).map(task => (
    <Todo key={task.id} id={task.id} name={task.name} completed={task.completed}
      toggleTaskCompleted={toggleTaskCompleted} deleteTask={deleteTask} editTask={editTask} />
  ));

  const tasksNoun = tasks.length === 1 ? "задача" : tasks.length >= 2 && tasks.length <= 4 ? "задачи" : "задач";
  const headingText = `${tasks.length} ${tasksNoun} осталось`;
  const remaining = tasks.filter(t => !t.completed).length;
  const remainingText = remaining === 1 ? "1 задача" : `${remaining} задач`;
  const prevRemaining = usePrevious(remaining);

  return (
    <div className="todoapp stack-large">
      <h1>Список дел</h1>
      <Form addTask={addTask} />
      <div className="filters btn-group stack-exception">
        {FILTER_NAMES.map(name => (
          <FilterButton key={name} name={name} isPressed={name === filter} setFilter={setFilter} />
        ))}
      </div>
      <h2 id="list-heading" tabIndex="-1">{headingText}</h2>
      <ul role="list" className="todo-list stack-large" aria-labelledby="list-heading">{tasksList}</ul>
      <p className="sr-only" aria-live="polite">{prevRemaining !== remaining ? `Осталось ${remainingText}` : ""}</p>
    </div>
  );
}
