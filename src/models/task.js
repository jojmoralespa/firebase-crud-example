// Simple Task model (factory) - fields: title, description, completed, createdAt, updatedAt
function createTaskPayload({ taskName, creator}) {
  return {
    taskName: taskName || '',
    creator: creator || '',
  };
}

class Task {
  taskName;
  creator;
  constructor( {taskName, creator} ) {
    this.taskName = taskName;
    this.creator = creator;
  }
}
module.exports = { createTaskPayload, Task };