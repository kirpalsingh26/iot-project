import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default function serveFrontend(app) {
  const buildPath = path.join(__dirname, '../dist');
  app.use(express.static(buildPath));
  app.use('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}
