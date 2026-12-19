const express = require("express");
const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");

const requireEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
};

const PORT = requireEnv("PORT");
const IMAGE_URL = requireEnv("IMAGE_URL");
const IMAGE_DIR = requireEnv("IMAGE_DIR");
const IMAGE_MAX_AGE_MS = Number(requireEnv("IMAGE_MAX_AGE_MS"));
const TODOS_URL = requireEnv("TODOS_URL");
const TODO_MAX_LENGTH = Number(requireEnv("TODO_MAX_LENGTH"));

const IMAGE = path.join(IMAGE_DIR, "image.jpg");
const META = path.join(IMAGE_DIR, "image-meta.json");

const app = express();
let fetching = null;

const readMeta = async () => {
  try {
    return JSON.parse(await fsp.readFile(META, "utf8"));
  } catch {
    return null;
  }
};

const fetchImage = () => {
  if (fetching) return fetching;
  fetching = (async () => {
    const res = await fetch(IMAGE_URL);
    if (!res.ok) throw new Error(`Image source responded ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());

    await fsp.mkdir(IMAGE_DIR, { recursive: true });
    await fsp.writeFile(`${IMAGE}.tmp`, buffer);
    await fsp.rename(`${IMAGE}.tmp`, IMAGE);
    await fsp.writeFile(META, JSON.stringify({ fetchedAt: Date.now() }));
    console.log(`New image fetched at ${new Date().toISOString()}`);
  })().finally(() => {
    fetching = null;
  });
  return fetching;
};

app.use(express.static(path.join(__dirname, "public")));

// Configuración para el frontend (el navegador no puede leer env variables)
app.get("/config", (req, res) => {
  res.json({ todosUrl: TODOS_URL, maxTodoLength: TODO_MAX_LENGTH });
});

app.get("/image", async (req, res) => {
  try {
    const meta = await readMeta();

    if (!meta || !fs.existsSync(IMAGE)) {
      await fetchImage();
    } else if (Date.now() - meta.fetchedAt > IMAGE_MAX_AGE_MS) {
      fetchImage().catch((err) => console.error(err.message));
    }

    res.set("Cache-Control", "no-store");
    res.sendFile(IMAGE);
  } catch (err) {
    console.error(err.message);
    res.status(502).send("Could not get image");
  }
});

app.get("/shutdown", (req, res) => {
  res.send("Shutting down...");
  console.log("Shutdown requested");
  setTimeout(() => process.exit(1), 100);
});

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});
