const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

let counter = 0; // en memoria (sin volumen por ahora)

// Para el navegador: responde e incrementa
app.get("/pingpong", (req, res) => {
  res.send(`pong ${counter}`);
  counter++;
});

// Para Log output: solo consulta, no incrementa
app.get("/pings", (req, res) => {
  res.json({ pongs: counter });
});

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});
