import { beforeEach, describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';

let app;
beforeEach(() => { app = createApp(); });

describe('Projects API', () => {
  it('starts empty', async () => {
    const res = await request(app).get('/api/projects').expect(200);
    expect(res.body).toEqual([]);
  });

  it('creates and lists a project', async () => {
    const res = await request(app).post('/api/projects')
      .send({ title: 'Сайт кафедри' }).expect(201);
    expect(res.body).toEqual({ id: 1, title: 'Сайт кафедри', done: false });
    const list = await request(app).get('/api/projects').expect(200);
    expect(list.body).toEqual([res.body]);
  });

  it('trims the title before saving', async () => {
    const res = await request(app).post('/api/projects')
      .send({ title: '   Portal   ' }).expect(201);
    expect(res.body.title).toBe('Portal');
  });

  it('rejects too short title and keeps state', async () => {
    await request(app).post('/api/projects').send({ title: 'abcd' }).expect(400);
    const list = await request(app).get('/api/projects');
    expect(list.body).toEqual([]);
  });

  it('rejects too long title (81) and accepts 80', async () => {
    await request(app).post('/api/projects')
      .send({ title: 'a'.repeat(81) }).expect(400);
    await request(app).post('/api/projects')
      .send({ title: 'a'.repeat(80) }).expect(201);
  });

  it('rejects missing or non-string title', async () => {
    await request(app).post('/api/projects').send({}).expect(400);
    await request(app).post('/api/projects').send({ title: 12345 }).expect(400);
  });

  it('completes a project', async () => {
    await request(app).post('/api/projects').send({ title: 'Portal' }).expect(201);
    const res = await request(app).patch('/api/projects/1')
      .send({ done: true }).expect(200);
    expect(res.body.done).toBe(true);
    const list = await request(app).get('/api/projects');
    expect(list.body[0].done).toBe(true);
  });

  it('returns 404 for missing project', async () => {
    await request(app).patch('/api/projects/999').send({ done: true }).expect(404);
  });

  it('rejects done:false with 400 and does not change state', async () => {
    await request(app).post('/api/projects').send({ title: 'Portal' }).expect(201);
    await request(app).patch('/api/projects/1').send({ done: false }).expect(400);
    const list = await request(app).get('/api/projects');
    expect(list.body[0].done).toBe(false);
  });
});
