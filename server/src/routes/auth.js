import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError } from '../middleware/error.js';

const router = Router();
const session = (user) => ({
  token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { id: user.id, name: user.name, email: user.email },
});

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (typeof password !== 'string' || password.length < 8) throw new HttpError(400, 'Password must be at least 8 characters.');
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  // The type check blocks query-operator injection such as { "$ne": null }.
  if (typeof email !== 'string' || typeof password !== 'string') throw new HttpError(400, 'Email and password are required.');
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(401, 'Wrong email or password.');
  res.json(session(user));
});

export default router;
