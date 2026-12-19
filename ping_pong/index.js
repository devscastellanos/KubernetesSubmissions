const express = require("express");
const { Pool } = require("pg");

const PORT = process.env.PORT;
if (!PORT) {
  console.error("Missing required environment variable: PORT");
  process.exit(1);
}

// Pool sin argumentos: pg lee PGHOST, PGPORT, PGUSER, PGPASSWORD y PGDATABASE del entorno
const pool = new Pool();
const app = express();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// La base de datos puede tardar en estar lista: reintenta antes de rendirse
const initDb = async (retries = 10) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS counter (
          id INT PRIMARY KEY,
          value INT NOT NULL
        )
      `);
      await pool.query(
        "INSERT INTO counter (id, value) VALUES (1, 0) ON CONFLICT (id) DO NOTHING",
      );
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

app.get("/pingpong", async (req, res) => {
  try {
    // Incremento atómico: devuelve el valor nuevo
    const { rows } = await pool.query(
      "UPDATE counter SET value = value + 1 WHERE id = 1 RETURNING value",
    );
    res.send(`pong ${rows[0].value - 1}`);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Database error");
  }
});

app.get("/pings", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT value FROM counter WHERE id = 1");
    res.json({ pongs: rows[0].value });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Database error" });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Server started in port ${PORT}`));
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
