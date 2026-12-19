const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const PINGPONG_URL =
  process.env.PINGPONG_URL || "http://ping-pong-svc:2345/pings";
const logFile = path.join(__dirname, "files", "log.txt");

const getLastLogLine = () => {
  try {
    const lines = fs.readFileSync(logFile, "utf8").trim().split("\n");
    return lines[lines.length - 1];
  } catch {
    return "No logs yet";
  }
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
  res.type("text/plain").send(`${getLastLogLine()}.\nPing / Pongs: ${pongs}`);
});

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});
