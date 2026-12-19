const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const PINGPONG_URL =
  process.env.PINGPONG_URL || "http://ping-pong-svc:2345/pings";
const MESSAGE = process.env.MESSAGE || "";
const logFile = path.join(__dirname, "files", "log.txt");
const infoFile = path.join(__dirname, "config", "information.txt");

const readFileSafe = (filePath, fallback) => {
  try {
    return fs.readFileSync(filePath, "utf8").trim();
  } catch {
    return fallback;
  }
};

const getLastLogLine = () => {
  const lines = readFileSafe(logFile, "No logs yet").split("\n");
  return lines[lines.length - 1];
};

const getPongs = async () => {
  try {
    const res = await fetch(PINGPONG_URL);
    const data = await res.json();
    return data.pongs;
  } catch (err) {
    console.error(`Could not reach ping-pong: ${err.message}`);
    return "N/A";
  }
};

app.get("/", async (req, res) => {
  const pongs = await getPongs();
  // El archivo se lee en cada petición: así refleja cambios del ConfigMap sin reiniciar
  const fileContent = readFileSafe(infoFile, "information.txt not found");

  res
    .type("text/plain")
    .send(
      `file content: ${fileContent}\n` +
        `env variable: MESSAGE=${MESSAGE}\n` +
        `${getLastLogLine()}.\n` +
        `Ping / Pongs: ${pongs}`,
    );
});

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});
