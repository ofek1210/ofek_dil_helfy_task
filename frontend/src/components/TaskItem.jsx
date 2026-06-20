import { useState } from "react";

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const formattedDate = task.createdAt
    ? new Date(task.createdAt).toLocaleDateString()
    : "No date";

  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <div className="task-card-header">
        <span className={`priority-badge ${task.priority}`}>
          {task.priority}
        </span>

        <span className="task-date">{formattedDate}</span>
      </div>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={task.completed ? "status completed" : "status pending"}>
          {task.completed ? "Completed" : "Pending"}
        </span>
      </p>

      {showConfirm ? (
        <div className="delete-confirm">
          <p>Delete this task?</p>

          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(task.id)}
          >
            Yes
          </button>

          <button
            type="button"
            onClick={() => setShowConfirm(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="task-actions">
          <button type="button" onClick={() => onToggle(task.id)}>
            {task.completed ? "Mark Pending" : "Complete"}
          </button>

          <button type="button" onClick={() => onEdit(task)}>
            Edit
          </button>

          <button
            type="button"
            className="delete-button"
            onClick={() => setShowConfirm(true)}
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default TaskItem;