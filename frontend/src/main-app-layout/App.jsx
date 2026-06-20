import { useEffect, useState } from "react";
import TaskList from "../components/TaskList.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskFilter from "../components/TaskFilter.jsx";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask
} from "../services/taskService.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


//Bonus
const [searchTerm, setSearchTerm] = useState("");



  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSaveTask = async (taskData) => {
    try {
      setError("");

      if (editingTask) {
        const updatedTask = await updateTask(editingTask.id, {
          ...editingTask,
          ...taskData
        });

        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
          )
        );

        setEditingTask(null);
      } else {
        const newTask = await createTask(taskData);
        setTasks((prevTasks) => [...prevTasks, newTask]);
      }
    } catch (err) {
      setError(err.message || "Failed to save task");
    }
  };

  const handleDeleteTask = async (id) => {
  try {
    setError("");

    await deleteTask(id);

    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  } catch (err) {
    setError(err.message || "Failed to delete task");
  }
};

  const handleToggleTask = async (id) => {
    try {
      setError("");

      const updatedTask = await toggleTask(id);

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      );
    } catch (err) {
      setError(err.message || "Failed to update task status");
    }
  };

// Bonus: Filter tasks based on the selected filter
const filteredTasks = tasks
  .filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  })
  .filter((task) => {
    const searchText = `${task.title} ${task.description}`.toLowerCase();
    return searchText.includes(searchTerm.toLowerCase());
  });




  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="subtitle">
            Create, manage, and track your tasks with ease. Use the form to add new tasks or edit existing ones. Filter tasks by status to focus on what matters most.
        </p>
      </header>

      <main className="app-layout">
        <section className="panel form-panel">
          <TaskForm
            onSubmit={handleSaveTask}
            editingTask={editingTask}
            onCancelEdit={() => setEditingTask(null)}
          />
        </section>

        <section className="panel tasks-panel">
          <div className="tasks-header">
            <div>
              <h2>Tasks Carousel</h2>
              <p>{filteredTasks.length} tasks displayed</p>
            </div>
            
            <TaskFilter  
                 filter={filter}
                 onFilterChange={setFilter}
                 searchTerm={searchTerm}
                 onSearchChange={setSearchTerm}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading-box">Loading tasks...</div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onDelete={handleDeleteTask}
              onToggle={handleToggleTask}
              onEdit={setEditingTask}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;