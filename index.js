#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const TaskManager = require('./src/taskManager');
const { displayBanner, displayTasks, displayStats } = require('./src/display');

const taskManager = new TaskManager();

// Display banner
displayBanner();

program
  .name('taskflow')
  .description('A beautiful CLI task manager for developers')
  .version('1.0.0');

// Add task
program
  .command('add <task>')
  .description('Add a new task')
  .option('-p, --priority <level>', 'Priority level (high, medium, low)', 'medium')
  .option('-t, --tag <tag>', 'Add a tag/category')
  .action((task, options) => {
    const newTask = taskManager.addTask(task, options.priority, options.tag);
    console.log(chalk.green('✓ Task added successfully!'));
    console.log(chalk.gray(`  ID: ${newTask.id} | Priority: ${newTask.priority}`));
  });

// List tasks
program
  .command('list')
  .description('List all tasks')
  .option('-f, --filter <status>', 'Filter by status (pending, completed, all)', 'all')
  .option('-p, --priority <level>', 'Filter by priority (high, medium, low)')
  .option('-t, --tag <tag>', 'Filter by tag')
  .action((options) => {
    const tasks = taskManager.getTasks(options);
    displayTasks(tasks);
  });

// Complete task
program
  .command('done <id>')
  .description('Mark a task as completed')
  .action((id) => {
    const task = taskManager.completeTask(parseInt(id));
    if (task) {
      console.log(chalk.green('✓ Task marked as completed!'));
      console.log(chalk.gray(`  "${task.task}"`));
    } else {
      console.log(chalk.red('✗ Task not found'));
    }
  });

// Delete task
program
  .command('delete <id>')
  .description('Delete a task')
  .action((id) => {
    const deleted = taskManager.deleteTask(parseInt(id));
    if (deleted) {
      console.log(chalk.green('✓ Task deleted successfully!'));
    } else {
      console.log(chalk.red('✗ Task not found'));
    }
  });

// Search tasks
program
  .command('search <query>')
  .description('Search tasks by keyword')
  .action((query) => {
    const tasks = taskManager.searchTasks(query);
    if (tasks.length > 0) {
      displayTasks(tasks);
    } else {
      console.log(chalk.yellow('No tasks found matching your search.'));
    }
  });

// Show statistics
program
  .command('stats')
  .description('Show task statistics')
  .action(() => {
    const stats = taskManager.getStats();
    displayStats(stats);
  });

// Clear all completed tasks
program
  .command('clear')
  .description('Clear all completed tasks')
  .action(() => {
    const count = taskManager.clearCompleted();
    console.log(chalk.green(`✓ Cleared ${count} completed task(s)`));
  });

program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
