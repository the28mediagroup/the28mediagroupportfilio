import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HTML_FILE = path.join(__dirname, 'Scaffold Portfolio & Website Storefront.html');

app.disable('x-powered-by');

app.get('/', (_req, res) => {
  res.sendFile(HTML_FILE);
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((_req, res) => {
  res.sendFile(HTML_FILE);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
