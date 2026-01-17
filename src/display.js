const chalk = require('chalk');
const Table = require('cli-table3');

function displayBanner() {
  console.log(chalk.cyan.bold(`
╔════════════════════════════════════════╗
║                                        ║
║         TASKFLOW CLI v1.0.0            ║
║    Your Terminal Task Manager 📋       ║
║                                        ║
╚════════════════════════════════════════╝
  `));
}

function getPriorityColor(priority) {
  switch (priority) {
    case 'high':
      return chalk.red;
    case 'medium':
      return chalk.yellow;
    case 'low':
      return chalk.green;
    default:
      return chalk.white;
  }
}

function displayTasks(tasks) {
  if (tasks.length === 0) {
    console.log(chalk.yellow('\n📭 No tasks found. Add one with: taskflow add "Your task"\n'));
    return;
  }

  const table = new Table({
    head: [
      chalk.cyan.bold('ID'),
      chalk.cyan.bold('Task'),
      chalk.cyan.bold('Priority'),
      chalk.cyan.bold('Tag'),
      chalk.cyan.bold('Status')
    ],
    colWidths: [6, 40, 12, 15, 12],
    wordWrap: true
  });

  tasks.forEach(task => {
    const priorityColor = getPriorityColor(task.priority);
    const status = task.completed ? chalk.green('✓ Done') : chalk.gray('○ Pending');
    const taskText = task.completed ? chalk.gray.strikethrough(task.task) : task.task;
    
    table.push([
      task.id,
      taskText,
      priorityColor(task.priority.toUpperCase()),
      task.tag || chalk.gray('-'),
      status
    ]);
  });

  console.log('\n' + table.toString() + '\n');
}

function displayStats(stats) {
  console.log(chalk.cyan.bold('\n📊 Task Statistics\n'));
  
  const table = new Table({
    head: [chalk.cyan.bold('Metric'), chalk.cyan.bold('Count')],
    colWidths: [25, 10]
  });

  table.push(
    ['Total Tasks', stats.total],
    [chalk.green('✓ Completed'), stats.completed],
    [chalk.yellow('○ Pending'), stats.pending],
    [''],
    [chalk.red('High Priority'), stats.high],
    [chalk.yellow('Medium Priority'), stats.medium],
    [chalk.green('Low Priority'), stats.low]
  );

  console.log(table.toString());
  
  if (stats.total > 0) {
    const completionRate = ((stats.completed / stats.total) * 100).toFixed(1);
    console.log(chalk.cyan(`\n🎯 Completion Rate: ${completionRate}%\n`));
  }
}

module.exports = {
  displayBanner,
  displayTasks,
  displayStats
};
