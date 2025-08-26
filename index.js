import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import morgan from 'morgan';
import compression from 'compression';
import helmet from 'helmet';
import cors from 'cors';

import projectsRouter from './routes/projects.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Security & performance middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(morgan('dev'));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/projects', projectsRouter);

app.get('/', (req, res) => {
  res.render('index', { pageTitle: 'Home' });
});

app.get('/projects', (req, res) => {
  res.render('projects', { pageTitle: 'Projects' });
});

// Fallback 404
app.use((req, res) => {
  res.status(404).render('index', { pageTitle: 'Not Found' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


