const express = require("express");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// En memoria por ahora (la base de datos llega más adelante)
const todos = [
  { id: crypto.randomUUID(), text: "Learn Kubernetes basics", done: false },
  {
    id: crypto.randomUUID(),
    text: "Deploy application to cluster",
    done: false,
  },
  {
    id: crypto.randomUUID(),
    text: "Configure persistent volumes",
    done: false,
  },
];

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const text = (req.body?.text || "").trim();

  if (!text) return res.status(400).json({ error: "Todo text is required" });
  if (text.length > 140)
    return res
      .status(400)
      .json({ error: "Todo must be 140 characters or less" });

  const todo = { id: crypto.randomUUID(), text, done: false };
  todos.push(todo);
  console.log(`Todo created: ${text}`);
  res.status(201).json(todo);
});

app.listen(PORT, () => {
  console.log(`Todo backend started in port ${PORT}`);
});
