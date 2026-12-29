const express = require("express");
const { Pool } = require("pg");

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
["PGHOST", "PGPORT", "PGUSER", "PGPASSWORD", "PGDATABASE"].forEach(requireEnv);

const pool = new Pool(); // lee las variables PG* del entorno
const app = express();
app.use(express.json());

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const initDb = async (retries = 10) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS todos (
          id SERIAL PRIMARY KEY,
          text TEXT NOT NULL,
          done BOOLEAN NOT NULL DEFAULT false,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        )
      `);
      console.log("Database ready");
      return;
    } catch (err) {
      console.log(
        `Database not ready (attempt ${attempt}/${retries}): ${err.message}`,
      );
      await sleep(3000);
    }
  }
  throw new Error("Could not connect to the database");
};

app.get("/todos", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, text, done FROM todos ORDER BY id",
    );
    res.json(rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/todos", async (req, res) => {
  const text = (req.body?.text || "").trim();

  if (!text) return res.status(400).json({ error: "Todo text is required" });
  if (text.length > TODO_MAX_LENGTH) {
    return res
      .status(400)
      .json({ error: `Todo must be ${TODO_MAX_LENGTH} characters or less` });
  }

  try {
    // Consulta parametrizada ($1): evita inyección SQL
    const { rows } = await pool.query(
      "INSERT INTO todos (text) VALUES ($1) RETURNING id, text, done",
      [text],
    );
    console.log(`Todo created: ${text}`);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Database error" });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Todo backend started in port ${PORT}`));
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
