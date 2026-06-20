import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-carousel">
        <h3>No tasks found</h3>
        <p>Create a task or change the selected filter.</p>
      </div>
    );
  }

  const carouselTasks = [...tasks, ...tasks, ...tasks];

  return (
    <div className="carousel-wrapper">
      <div
        className="carousel-track"
        style={{
          animationDuration: `${Math.max(tasks.length * 6, 16)}s`
        }}
      >
        {carouselTasks.map((task, index) => (
          <TaskItem
            key={`${task.id}-${index}`}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;