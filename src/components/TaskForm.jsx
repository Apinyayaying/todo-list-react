import { useState } from "react";

// This component only cares about ONE thing: collecting text + a due date
// and handing them up to the parent via the onAdd prop.
// It does not know anything about the task list itself — that's the parent's job.
export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    const trimmed = text.trim();
    if (trimmed === "") return;

    onAdd(trimmed, dueDate);

    // reset the form for the next task
    setText("");
    setDueDate("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          placeholder="What do you need to do?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
}
