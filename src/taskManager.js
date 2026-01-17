const fs = require('fs');
const path = require('path');

class TaskManager {
  constructor() {
    this.tasksFile = path.join(process.cwd(), 'tasks.json');
    this.tasks = this.loadTasks();
  }

  loadTasks() {
    try {
      if (fs.existsSync(this.tasksFile)) {
        const data = fs.readFileSync(this.tasksFile, 'utf8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading tasks:', error.message);
    }
    return [];
  }

  saveTasks() {
    try {
      fs.writeFileSync(this.tasksFile, JSON.stringify(this.tasks, null, 2));
    } catch (error) {
      console.error('Error saving tasks:', error.message);
    }
  }

  addTask(task, priority = 'medium', tag = null) {
    const newTask = {
      id: this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1,
      task,
      priority: priority.toLowerCase(),
      tag,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(newTask);
    this.saveTasks();
    return newTask;
  }

  getTasks(options = {}) {
    let filtered = [...this.tasks];

    // Filter by status
    if (options.filter === 'pending') {
      filtered = filtered.filter(t => !t.completed);
    } else if (options.filter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    }

    // Filter by priority
    if (options.priority) {
      filtered = filtered.filter(t => t.priority === options.priority.toLowerCase());
    }

    // Filter by tag
    if (options.tag) {
      filtered = filtered.filter(t => t.tag === options.tag);
    }

    return filtered;
  }

  completeTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
      task.completedAt = new Date().toISOString();
      this.saveTasks();
      return task;
    }
    return null;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      this.saveTasks();
      return true;
    }
    return false;
  }

  searchTasks(query) {
    const lowerQuery = query.toLowerCase();
    return this.tasks.filter(t => 
      t.task.toLowerCase().includes(lowerQuery) ||
      (t.tag && t.tag.toLowerCase().includes(lowerQuery))
    );
  }

  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const high = this.tasks.filter(t => t.priority === 'high' && !t.completed).length;
    const medium = this.tasks.filter(t => t.priority === 'medium' && !t.completed).length;
    const low = this.tasks.filter(t => t.priority === 'low' && !t.completed).length;

    return { total, completed, pending, high, medium, low };
  }

  clearCompleted() {
    const count = this.tasks.filter(t => t.completed).length;
    this.tasks = this.tasks.filter(t => !t.completed);
    this.saveTasks();
    return count;
  }
}

module.exports = TaskManager;
