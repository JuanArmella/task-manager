const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const task = {
  id: Date.now(),
  text: req.body.text,
  priority: req.body.priority,
  date: req.body.date
  };

  tasks.push(task);

  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({ message: "Tarea eliminada" });
});

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});