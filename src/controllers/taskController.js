// In-memory store (replace with MongoDB/PostgreSQL in production)
let tasks = [];
let nextId = 1;

// GET /api/tasks
exports.getAllTasks = (req, res) => {
  const { status } = req.query;
  let result = tasks;
  if (status) {
    result = tasks.filter(t => t.status === status);
  }
  res.json({ success: true, count: result.length, data: result });
};

// POST /api/tasks
exports.createTask = (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    description: description ? description.trim() : '',
    priority: priority || 'medium',   // low | medium | high
    status: 'pending',                // pending | in-progress | completed
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tasks.push(task);
  res.status(201).json({ success: true, data: task });
};

// PUT /api/tasks/:id
exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ success: false, message: `Task with id ${id} not found` });
  }

  const allowedFields = ['title', 'description', 'status', 'priority'];
  allowedFields.forEach(field => {
    if (req.body[field] !== undefined) {
      task[field] = req.body[field];
    }
  });
  task.updatedAt = new Date().toISOString();

  res.json({ success: true, data: task });
};

// DELETE /api/tasks/:id
exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `Task with id ${id} not found` });
  }

  tasks.splice(index, 1);
  res.json({ success: true, message: `Task ${id} deleted successfully` });
};
