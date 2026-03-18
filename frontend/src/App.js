import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState("all");

  const API = "http://localhost:5000/api/tasks";

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {

    if (!title.trim()) return;

    await axios.post(API, {
      title: title,
      status: "pending",
      dueDate: dueDate
    });

    setTitle("");
    setDueDate("");

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  const updateStatus = async (task) => {

    const newStatus =
      task.status === "completed"
        ? "pending"
        : "completed";

    await axios.put(`${API}/${task._id}`, {
      title: task.title,
      status: newStatus,
      dueDate: task.dueDate
    });

    fetchTasks();
  };

  const editTask = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
  };

  const updateTask = async () => {

    const task = tasks.find(t => t._id === editId);

    await axios.put(`${API}/${editId}`, {
      title: editTitle,
      status: task.status,
      dueDate: task.dueDate
    });

    setEditId(null);
    setEditTitle("");

    fetchTasks();
  };

  const filteredTasks = tasks.filter(task => {

    if (filter === "completed")
      return task.status === "completed";

    if (filter === "pending")
      return task.status === "pending";

    return true;
  });

  const completedCount =
    tasks.filter(t => t.status === "completed").length;

  const progress =
    tasks.length === 0
      ? 0
      : (completedCount / tasks.length) * 100;

  return (

    <div className={darkMode ? "app dark" : "app"}>

      <div className="card">

        <h1 className="title">Student Task Manager</h1>

        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <p className="subtitle">
          Stay organized and track your assignments
        </p>

        <div className="progress-box">

          <div className="progress-text">
            <span>Progress</span>
            <span>{completedCount} / {tasks.length} completed</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progress + "%" }}
            ></div>
          </div>

        </div>

        <div className="task-input">

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to do?"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button onClick={addTask}>
            Add Task
          </button>

        </div>

        <div className="filters">

          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("pending")}>
            Pending
          </button>

          <button onClick={() => setFilter("completed")}>
            Completed
          </button>

        </div>

        {filteredTasks.length === 0 ? (

          <div className="empty">

            <div className="empty-icon">☑</div>

            <h3>No tasks yet</h3>

            <p>Add your first task to get started!</p>

          </div>

        ) : (

          <div className="task-list">

            {filteredTasks.map((task) => (

              <div className="task-card" key={task._id}>

                {editId === task._id ? (

                  <>
                    <input
                      value={editTitle}
                      onChange={(e) =>
                        setEditTitle(e.target.value)
                      }
                    />

                    <button onClick={updateTask}>
                      Save
                    </button>
                  </>

                ) : (

                  <>

                    <div className="task-left">

                      <div
                        className="check"
                        onClick={() => updateStatus(task)}
                      >
                        {task.status === "completed" ? "✔" : ""}
                      </div>

                      <div>

                        <span
                          className={
                            task.status === "completed"
                              ? "task completed"
                              : "task"
                          }
                        >
                          {task.title}
                        </span>

                        {task.dueDate && (
                          <div className="due">
                            Due: {task.dueDate}
                          </div>
                        )}

                      </div>

                    </div>

                    <div className="buttons">

                      <button
                        onClick={() => editTask(task)}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>

                    </div>

                  </>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default App;