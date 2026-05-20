import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Media");

  const getTasks = async () => {
    const res = await axios.get("http://localhost:3001/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {
    if (text.trim() === "") return;

    const newTask = {
      text,
      priority,
      date: new Date().toLocaleDateString()
    };

    await axios.post("http://localhost:3001/tasks", newTask);

    setText("");
    setPriority("Media");

    getTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:3001/tasks/${id}`);
    getTasks();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Task Manager</h1>

        <p className="counter">
          Total de tareas: <span>{tasks.length}</span>
        </p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Escribe una tarea..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyPress}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Alta</option>
            <option>Media</option>
            <option>Baja</option>
          </select>

          <button onClick={addTask}>
            Agregar
          </button>
        </div>

        <div className="tasks-container">
          {tasks.length === 0 ? (
            <p className="empty">
              No hay tareas aún
            </p>
          ) : (
            tasks.map((task) => (
              <div className="task" key={task.id}>
                <div>
                  <h3>{task.text}</h3>

                  <p className="date">
                    Fecha: {task.date}
                  </p>

                  <span className={`priority ${task.priority}`}>
                    {task.priority}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  X
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;