import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';

process.env.JWT_SECRET = 'test-secret';
let db;
before(async () => {
  db = await MongoMemoryServer.create();
  await mongoose.connect(db.getUri());
  await mongoose.model('User').init(); // build the unique index first
});
after(async () => { await mongoose.disconnect(); await db?.stop(); });

const register = (email) => request(app).post('/api/auth/register').send({ name: 'T', email, password: 'password123' });
const as = (token) => (method, url) => request(app)[method](url).set('Authorization', `Bearer ${token}`);

test('auth: validation, duplicates, wrong password, missing token', async () => {
  await register('a@x.com').expect(201);
  await register('a@x.com').expect(409);
  await register('bad').expect(400);
  await request(app).post('/api/auth/login').send({ email: 'a@x.com', password: 'nope-nope' }).expect(401);
  await request(app).post('/api/auth/login').send({ email: { $ne: null }, password: 'x' }).expect(400);
  await request(app).get('/api/projects').expect(401);
});

test('projects and tasks: workflow, filters, ownership, cascade', async () => {
  const me = as((await register('b@x.com')).body.token);
  const other = as((await register('c@x.com')).body.token);
  const project = (await me('post', '/api/projects').send({ name: 'App' }).expect(201)).body;
  await me('post', '/api/projects').send({ name: '' }).expect(400);
  await me('patch', `/api/projects/${project._id}`).send({ name: 'App v2' }).expect(200);
  const task = (await me('post', '/api/tasks').send({ project: project._id, title: 'Fix (bug)', priority: 'high' }).expect(201)).body;
  await me('patch', `/api/tasks/${task._id}`).send({ status: 'completed' }).expect(200);
  await me('patch', `/api/tasks/${task._id}`).send({ status: 'done' }).expect(400);
  await me('patch', `/api/tasks/${task._id}`).send({ status: null }).expect(400);
  await me('patch', `/api/tasks/${task._id}`).send({ priority: null }).expect(400);
  assert.equal((await me('get', '/api/tasks?search=(bug&priority=high&status=completed')).body.length, 1);
  assert.equal((await me('get', '/api/stats')).body.completed, 1);
  await other('delete', `/api/tasks/${task._id}`).expect(404);
  await other('post', '/api/tasks').send({ project: project._id, title: 'x' }).expect(404);
  await me('delete', `/api/projects/${project._id}`).expect(204);
  assert.equal((await me('get', '/api/tasks')).body.length, 0);
});
