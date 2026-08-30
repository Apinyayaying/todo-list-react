import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm.jsx";
import Filters from "./components/Filters.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  // ---- State ----
  // Lazy initializer: this function only runs ONCE, on the first render,
  // so we don't re-read localStorage on every re-render.
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all");

  // ---- Effect: whenever `tasks` changes, save it to localStorage ----
  // This replaces the manual saveTasks() calls from the vanilla JS version.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ---- Actions ----
  // In React we never mutate state directly — we always create a NEW array
  // and pass it to setTasks(). That's what triggers React to re-render.
  function addTask(text, dueDate) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      dueDate: dueDate || "",
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  // ---- Derived values (calculated fresh on every render, no extra state needed) ----
  const visibleTasks = tasks
    .filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    })
    .slice()
    .sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });

  const remaining = tasks.filter((t) => !t.completed).length;
  const percentDone =
    tasks.length === 0
      ? 0
      : Math.round(((tasks.length - remaining) / tasks.length) * 100);

  return (
    <main className="app">
      <h1>My To-Do List (React)</h1>

      <TaskForm onAdd={addTask} />
      <ProgressBar percent={percentDone} />
      <Filters currentFilter={filter} onChange={setFilter} />

      <TaskList
        tasks={visibleTasks}
        hasAnyTasks={tasks.length > 0}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

      <p id="task-count">
        {remaining} task{remaining !== 1 ? "s" : ""} left
      </p>
    </main>
  );
}
