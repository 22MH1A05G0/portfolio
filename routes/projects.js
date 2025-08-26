import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

const dataPath = path.join(__dirname, '..', 'data', 'projects.json');

router.get('/', (req, res) => {
  try {
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const projects = JSON.parse(raw);
    res.json({ projects });
  } catch (error) {
    console.error('Failed to read projects.json', error);
    res.status(500).json({ error: 'Failed to load projects' });
  }
});

export default router;


