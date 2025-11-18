const taskRepo = require('../repositories/taskRepository');
const { createTaskPayload } = require('../models/task');

async function createTask(data) {
  const payload = createTaskPayload(data);
  return await taskRepo.createTask(payload);
}

async function listTasks() {
  return await taskRepo.getAllTasks();
}

async function getTask(id) {
  return await taskRepo.getTaskById(id);
}

async function updateTask(id, changes) {
  return await taskRepo.updateTask(id, changes);
}

async function removeTask(id) {
  return await taskRepo.deleteTask(id);
}

module.exports = { createTask, listTasks, getTask, updateTask, removeTask };
