import express from 'express';
import cors from 'cors';
import { requireAuth } from './middleware/auth.js';
import { notFound, errorHandler } from './middleware/error.js';
import auth from './routes/auth.js';
import projects from './routes/projects.js';
import tasks from './routes/tasks.js';
import stats from './routes/stats.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/auth', auth);
app.use('/api/projects', requireAuth, projects);
app.use('/api/tasks', requireAuth, tasks);
app.use('/api/stats', requireAuth, stats);
app.use(notFound);
app.use(errorHandler);
export default app;
