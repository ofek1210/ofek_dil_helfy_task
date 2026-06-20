import express from 'express';

const router = express.Router();

let tasks = [
    {
        id:1,
        title: "Task 1",
        description: "Description for Task 1",
        completed: false,
        createdAt: new Date(),
        priority: "high"
    },
    {
        id:2,
        title: "Task 2",
        description: "Description for Task 2",
        completed: true,
        createdAt: new Date(),
        priority: "medium"
    },
    {
        id:3,
        title: "Task 3",
        description: "Description for Task 3",
        completed: false,
        createdAt: new Date(),
        priority: "low"
    }
];
    let nextId = 4;

// Helper function to validate priority
const isValidPriority = (priority) => {
  return ["low", "medium", "high"].includes(priority);
};


// Get all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasks);
});

// post a new task
router.post("/", (req, res) => {
    const { title, description, priority } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
    }
    if (!priority || !isValidPriority(priority)) {
  return res.status(400).json({
    error: "Priority must be one of: low, medium, high"
  });
}

    const newTask = {
        id: nextId++,
        title,
        description,
        completed: false,
        createdAt: new Date(),
        priority: priority
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Update a task
router.put("/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const { title, description, completed, priority } = req.body;

    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }

    // Update the task properties
    task.title = title || task.title;
    task.description = description || task.description;
    task.completed = typeof completed === "boolean" ? completed : task.completed;
    task.priority = priority || task.priority;
   

    res.status(200).json(task);
});

// Delete a task
router.delete("/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const taskExists = tasks.some((task) => task.id === taskId);

  if (!taskExists) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks = tasks.filter((task) => task.id !== taskId);

  res.status(200).json({ message: "Task deleted successfully" });
});

// patch a task
router.patch("/:id/toggle", (req, res) => {
  const taskId = Number(req.params.id);

  const task = tasks.find((task) => task.id === taskId);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.completed = !task.completed;

  res.status(200).json(task);
});

export default router;
