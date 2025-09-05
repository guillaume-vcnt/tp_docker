"use strict";

import express from "express";
import dotenv from "dotenv";
import path, { dirname } from "node:path";
import { fileURLToPath } from "url";

dotenv.config();

// __dirname en ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicDirPath = path.join(__dirname, "../app");

// Constants ENV
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || "0.0.0.0";

// App
const app = express();
app.use(express.static(publicDirPath));
app.get("/", (req, res) => {
  res.sendFile(path.join(publicDirPath, "index.html"));
});
app.listen(PORT, HOST, () => {
  console.log(`Running on http://${HOST}:${PORT}`);
});
