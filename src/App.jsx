/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [tasks, setTasks] = useState([]);

  // Form state
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [status, setStatus] = useState("TODO");

  // Search state
  const [search, setSearch] = useState("");
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [formError, setFormError] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const handleAddTask = async () => {
    if (!title.trim()) {
      setFormError("Title is required.");
      return;
    }
    setFormError("");

    try {
      await api.post("/tasks", {
        title,
        priority,
        status,
      });

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task", err);
    }
  };

  // Debounce + search filter
  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = tasks.filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase()),
      );

      setFilteredTasks(filtered);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, tasks]);

  const displayTasks = search.length > 0 ? filteredTasks : tasks;

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Task Manager</h1>

      {/* Add Task */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Enter title"
          value={title}
          onChange={(e) => {
            setFormError("");
            setTitle(e.target.value);
          }}
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>

        <button onClick={handleAddTask}>Add Task</button>
      </div>

      {/* Search */}
     
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginBottom: "20px", width: "100%" }}
        />


      {/* Task List */}
      {formError && (
        <p
          style={{
            margin: 0,
            color: "#c62828",
            fontSize: "12px",
            fontWeight: 500,
          }}
        >
          {formError}
        </p>
      )}
      {displayTasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        displayTasks.map((task) => (
          <div
            key={task.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <h3>{task.title}</h3>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>

            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
