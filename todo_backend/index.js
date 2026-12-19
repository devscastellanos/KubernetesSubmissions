const express = require("express");
const crypto = require("crypto");

const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
};

const PORT = requireEnv("PORT");
const TODO_MAX_LENGTH = Number(requireEnv("TODO_MAX_LENGTH"));

const app = express();
app.use(express.json());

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
  if (text.length > TODO_MAX_LENGTH) {
    return res
      .status(400)
      .json({ error: `Todo must be ${TODO_MAX_LENGTH} characters or less` });
  }

  const todo = { id: crypto.randomUUID(), text, done: false };
  todos.push(todo);
  console.log(`Todo created: ${text}`);
  res.status(201).json(todo);
});

app.listen(PORT, () => {
  console.log(`Todo backend started in port ${PORT}`);
});
