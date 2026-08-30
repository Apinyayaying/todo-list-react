import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, hasAnyTasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <ul className="task-list">
        <li className="empty-state">
          {hasAnyTasks
            ? "✅ No tasks in this view."
            : "🌤️ Nothing here yet. Add your first task above."}
        </li>
      </ul>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
