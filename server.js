// server.js
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Path ke file token storage
const tokenStoragePath = path.join(__dirname, 'public', 'data', 'token-storage.json');

// Pastikan folder dan file ada
if (!fs.existsSync(path.join(__dirname, 'public', 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'public', 'data'), { recursive: true });
}

if (!fs.existsSync(tokenStoragePath)) {
  fs.writeFileSync(tokenStoragePath, JSON.stringify({ tokens: [] }, null, 2));
}

// Endpoint untuk menyimpan tokens
app.post('/api/save-tokens', (req, res) => {
  try {
    const { tokens } = req.body;
    fs.writeFileSync(tokenStoragePath, JSON.stringify({ tokens }, null, 2));
    res.json({ success: true, message: 'Tokens saved successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Endpoint untuk mengambil tokens
app.get('/api/get-tokens', (req, res) => {
  try {
    const data = fs.readFileSync(tokenStoragePath, 'utf-8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.json({ tokens: [] });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Token server running on http://localhost:${PORT}`);
  console.log(`📝 Generate token: http://localhost:3333/admin/generate-token`);
});