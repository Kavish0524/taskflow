const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET    /api/tasks        - Get all tasks
// POST   /api/tasks        - Create a new task
// PUT    /api/tasks/:id    - Update a task
// DELETE /api/tasks/:id    - Delete a task

router.get('/',      taskController.getAllTasks);
router.post('/',     taskController.createTask);
router.put('/:id',   taskController.updateTask);
router.delete('/:id',taskController.deleteTask);

module.exports = router;
