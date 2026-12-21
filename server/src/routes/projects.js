import { Router } from 'express';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { HttpError } from '../middleware/error.js';
import { pick } from '../utils.js';

const router = Router();
const FIELDS = ['name', 'description'];

async function findOwned(req) {
  const project = await Project.findOne({ _id: req.params.id, owner: req.userId });
  if (!project) throw new HttpError(404, 'Project not found.');
  return project;
}

router.get('/', async (req, res) => res.json(await Project.find({ owner: req.userId }).sort('-createdAt')));
router.post('/', async (req, res) => res.status(201).json(await Project.create({ ...pick(req.body, FIELDS), owner: req.userId })));
router.patch('/:id', async (req, res) => {
  const project = await findOwned(req);
  res.json(await project.set(pick(req.body, FIELDS)).save());
});
router.delete('/:id', async (req, res) => {
  const project = await findOwned(req);
  await Task.deleteMany({ project: project._id });
  await project.deleteOne();
  res.status(204).end();
});

export default router;
