import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "task_tracker_tasks";

/**
 * Task Tracker App
 * Task type: { id: string, title: string, completed: boolean, createdAt: string }
 */
export default function App() {
  const [taskText, setTaskText] = useState("");
  
  // Load initial tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load tasks from localStorage:", error);
      return [];
    }
  });

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage:", error);
    }
  }, [tasks]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  // Handler: Add a new task
  function addTask(e) {
    e.preventDefault();
    
    const trimmedTitle = taskText.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setTaskText("");
  }

  // Handler: Toggle task completion status
  function toggleTaskCompletion(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // Handler: Delete a task
  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  // Handler: Clear all completed tasks
  function clearCompleted() {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  }

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <div>
            <h1 className="title">Task Tracker</h1>
            <p className="subtitle">Add tasks, track progress, and mark completed.</p>
          </div>
        </header>

        {/* Statistics Section */}
        <section className="stats" aria-label="Task statistics">
          <div className="stat" role="status" aria-label={`Total tasks: ${stats.total}`}>
            <span className="statLabel">Total</span>
            <span className="statValue">{stats.total}</span>
          </div>
          <div className="stat" role="status" aria-label={`Pending tasks: ${stats.pending}`}>
            <span className="statLabel">Pending</span>
            <span className="statValue">{stats.pending}</span>
          </div>
          <div className="stat" role="status" aria-label={`Completed tasks: ${stats.completed}`}>
            <span className="statLabel">Completed</span>
            <span className="statValue">{stats.completed}</span>
          </div>
        </section>

        {/* Add Task Form */}
        <form className="form" onSubmit={addTask} aria-label="Add new task">
          <input
            className="input"
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Enter a new task..."
            aria-label="New task description"
            autoComplete="off"
          />
          <button 
            className="btn" 
            type="submit"
            aria-label="Add task"
            disabled={!taskText.trim()}
          >
            Add Task
          </button>
        </form>

        {/* Task List */}
        <main className="listArea" role="main" aria-label="Task list">
          {tasks.length === 0 ? (
            <div className="empty" role="status">
              <p>No tasks yet.</p>
              <p className="muted">Add your first task above 👆</p>
            </div>
          ) : (
            <ul className="list" role="list" aria-label={`${tasks.length} tasks`}>
              {tasks.map((task) => (
                <li 
                  key={task.id} 
                  className={`item ${task.completed ? "done" : ""}`}
                  role="listitem"
                >
                  <button
                    className="checkbox"
                    onClick={() => toggleTaskCompletion(task.id)}
                    aria-label={`Mark "${task.title}" as ${task.completed ? "pending" : "completed"}`}
                    aria-pressed={task.completed}
                    type="button"
                    title={task.completed ? "Mark as pending" : "Mark as completed"}
                  >
                    {task.completed ? "✓" : ""}
                  </button>

                  <div className="content">
                    <div className="taskTitle" role="text">{task.title}</div>
                    <span 
                      className={`badge ${task.completed ? "completed" : "pending"}`}
                      role="status"
                      aria-label={`Status: ${task.completed ? "Completed" : "Pending"}`}
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </div>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete task "${task.title}"`}
                    type="button"
                    title="Delete task"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </main>

        {/* Footer with Clear Completed Button */}
        <footer className="footer">
          <button
            className="btnSecondary"
            type="button"
            onClick={clearCompleted}
            disabled={stats.completed === 0}
            aria-label={`Clear ${stats.completed} completed tasks`}
            title="Remove all completed tasks"
          >
            Clear Completed {stats.completed > 0 && `(${stats.completed})`}
          </button>
          <p className="mutedSmall" role="status" aria-live="polite">
            Saved locally in your browser.
          </p>
        </footer>
      </div>
    </div>
  );
}
