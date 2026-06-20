function TaskFilter({ filter, onFilterChange, searchTerm, onSearchChange }) {
  return (
    <div className="task-filter">
      <input
        className="search-input"
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => onFilterChange("all")}
      >
        All
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => onFilterChange("completed")}
      >
        Completed
      </button>

      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => onFilterChange("pending")}
      >
        Pending
      </button>
    </div>
  );
}

export default TaskFilter;