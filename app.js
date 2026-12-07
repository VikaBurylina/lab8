import express from 'express';
import { normalizeTitle } from './validation.js';

export function createApp() {
  const app = express();
  const projects = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static('public'));

  app.get('/api/projects', (req, res) => res.json(projects));

  app.post('/api/projects', (req, res) => {
    const title = normalizeTitle(req.body?.title);
    if (!title) return res.status(400).json({ error: 'invalid_title' });
    const project = { id: nextId++, title, done: false };
    projects.push(project);
    res.status(201).json(project);
  });

  app.patch('/api/projects/:id', (req, res) => {
    const project = projects.find(p => String(p.id) === req.params.id);
    if (!project) return res.status(404).json({ error: 'not_found' });
    if (req.body?.done !== true)
      return res.status(400).json({ error: 'invalid_done' });
    project.done = true;
    res.json(project);
  });

  return app;
}
