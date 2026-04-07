const API = '/api/tasks';
let currentFilter = 'all';

// Check health on load
async function checkHealth() {
  const badge = document.getElementById('healthBadge');
  try {
    const res = await fetch('/health');
    const data = await res.json();
    if (data.status === 'UP') {
      badge.textContent = '● Server UP';
      badge.className = 'health-badge up';
    }
  } catch {
    badge.textContent = '● Server DOWN';
    badge.className = 'health-badge down';
  }
}

async function fetchTasks() {
  const url = currentFilter === 'all' ? API : `${API}?status=${currentFilter}`;
  const res = await fetch(url);
  const data = await res.json();
  renderTasks(data.data);
}

function renderTasks(tasks) {
  const list = document.getElementById('taskList');
  const empty = document.getElementById('emptyMsg');
  list.innerHTML = '';

  if (!tasks || tasks.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  tasks.forEach(task => {
    const card = document.createElement('div');
    card.className = `task-card ${task.status === 'completed' ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="priority-dot ${task.priority}"></div>
      <div class="task-info">
        <div class="task-title">${escapeHtml(task.title)}</div>
        ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
      </div>
      <div class="task-actions">
        <select class="status-select" onchange="updateStatus(${task.id}, this.value)">
          <option value="pending"     ${task.status === 'pending'     ? 'selected' : ''}>Pending</option>
          <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
          <option value="completed"   ${task.status === 'completed'   ? 'selected' : ''}>Completed</option>
        </select>
        <button class="delete-btn" onclick="deleteTask(${task.id})">✕</button>
      </div>
    `;
    list.appendChild(card);
  });
}

async function addTask() {
  const title    = document.getElementById('taskTitle').value.trim();
  const desc     = document.getElementById('taskDesc').value.trim();
  const priority = document.getElementById('taskPriority').value;

  if (!title) {
    alert('Task title is required!');
    return;
  }

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description: desc, priority }),
  });

  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDesc').value  = '';
  fetchTasks();
}

async function updateStatus(id, status) {
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  fetchTasks();
}

async function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  fetchTasks();
}

function filterTasks(status, btn) {
  currentFilter = status;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  fetchTasks();
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
  checkHealth();
  fetchTasks();
  document.getElementById('taskTitle').addEventListener('keydown', e => {
    if (e.key === 'Enter') addTask();
  });
});
