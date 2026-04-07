const request = require('supertest');
const app = require('../src/app');

describe('TaskFlow API Tests', () => {

  describe('GET /health', () => {
    it('should return status UP', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('UP');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/tasks', () => {
    it('should return an array of tasks', async () => {
      const res = await request(app).get('/api/tasks');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'Test Task', description: 'Test Desc', priority: 'high' });
      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Task');
      expect(res.body.data.priority).toBe('high');
      expect(res.body.data.status).toBe('pending');
    });

    it('should return 400 if title is missing', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ description: 'No title here' });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update task status', async () => {
      // Create a task first
      const created = await request(app)
        .post('/api/tasks')
        .send({ title: 'Update Me' });
      const id = created.body.data.id;

      const res = await request(app)
        .put(`/api/tasks/${id}`)
        .send({ status: 'completed' });
      expect(res.statusCode).toBe(200);
      expect(res.body.data.status).toBe('completed');
    });

    it('should return 404 for non-existent task', async () => {
      const res = await request(app)
        .put('/api/tasks/9999')
        .send({ status: 'completed' });
      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const created = await request(app)
        .post('/api/tasks')
        .send({ title: 'Delete Me' });
      const id = created.body.data.id;

      const res = await request(app).delete(`/api/tasks/${id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 for non-existent task', async () => {
      const res = await request(app).delete('/api/tasks/9999');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('GET /metrics', () => {
    it('should expose Prometheus metrics', async () => {
      const res = await request(app).get('/metrics');
      expect(res.statusCode).toBe(200);
      expect(res.text).toContain('http_requests_total');
    });
  });

});
