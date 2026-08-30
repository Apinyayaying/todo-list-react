// Helper: format "2026-09-05" into something readable like "5 Sep"
function formatDate(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// Helper: is this date before today (and not completed)?
function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate + "T00:00:00");
  return due < today;
}

// One row in the list. It receives a single task plus two callback props
// (onToggle, onDelete) so it never has to touch the tasks array directly —
// the parent (App) owns that state.
export default function TaskItem({ task, onToggle, onDelete }) {
  const classNames = [
    task.completed ? "completed" : "",
    isOverdue(task) ? "overdue" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={classNames}>
      <span className="task-text" onClick={() => onToggle(task.id)}>
        {task.text}
      </span>

      {task.dueDate && (
        <span className="due-badge">{formatDate(task.dueDate)}</span>
      )}

      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        ✕
      </button>
    </li>
  );
}
