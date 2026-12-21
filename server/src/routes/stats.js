import { Router } from 'express';
import Project from '../models/Project.js';
import Task from '../models/Task.js';

const router = Router();

router.get('/', async (req, res) => {
  const owner = req.userId;
  const count = (status) => Task.countDocuments({ owner, ...(status && { status }) });
  const [projects, tasks, pending, inProgress, completed] = await Promise.all([
    Project.countDocuments({ owner }), count(), count('pending'), count('in-progress'), count('completed'),
  ]);
  res.json({ projects, tasks, pending, inProgress, completed });
});

export default router;
