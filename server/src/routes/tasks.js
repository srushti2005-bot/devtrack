import { Router } from 'express';
import Task, { STATUSES, PRIORITIES } from '../models/Task.js';
import Project from '../models/Project.js';
import { HttpError } from '../middleware/error.js';
import { pick } from '../utils.js';

const router = Router();
const FIELDS = ['project', 'title', 'status', 'priority', 'deadline'];

async function assertOwnProject(id, owner) {
  if (id && !(await Project.exists({ _id: id, owner }))) throw new HttpError(404, 'Project not found.');
}
async function findOwned(req) {
  const task = await Task.findOne({ _id: req.params.id, owner: req.userId });
  if (!task) throw new HttpError(404, 'Task not found.');
  return task;
}

router.get('/', async (req, res) => {
  const { search, status, priority } = req.query;
  const filter = { owner: req.userId };
  if (typeof search === 'string' && search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (STATUSES.includes(status)) filter.status = status;
  if (PRIORITIES.includes(priority)) filter.priority = priority;
  res.json(await Task.find(filter).populate('project', 'name').sort('-createdAt'));
});
router.post('/', async (req, res) => {
  const data = pick(req.body, FIELDS);
  await assertOwnProject(data.project, req.userId);
  res.status(201).json(await Task.create({ ...data, owner: req.userId }));
});
router.patch('/:id', async (req, res) => {
  const task = await findOwned(req);
  const data = pick(req.body, FIELDS);
  await assertOwnProject(data.project, req.userId);
  res.json(await task.set(data).save());
});
router.delete('/:id', async (req, res) => {
  await (await findOwned(req)).deleteOne();
  res.status(204).end();
});

export default router;
