# 📋 TaskFlow CLI

> A beautiful and intuitive command-line task manager built for developers who live in the terminal.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![npm](https://img.shields.io/badge/npm-%3E%3D6.0.0-red.svg)

## 🎯 Why TaskFlow?

Stop switching between your terminal and browser just to manage tasks. TaskFlow brings task management directly to your command line with:

- **Zero Context Switching** - Stay in your terminal, stay in flow
- **Project-Specific Tasks** - Each project gets its own task list
- **Lightning Fast** - Add tasks in under 2 seconds
- **Beautiful UI** - Color-coded priorities and clean tables
- **100% Local** - No accounts, no cloud, complete privacy

Perfect for developers, DevOps engineers, and anyone who lives in the terminal.

---

## ✨ Features

- 🎨 **Beautiful Terminal UI** - Color-coded priorities and clean table layouts
- ⚡ **Lightning Fast** - Manage tasks without leaving your terminal
- 🏷️ **Tags & Categories** - Organize tasks with custom tags
- 🔍 **Smart Search** - Quickly find tasks by keyword
- 📊 **Statistics Dashboard** - Track your productivity with completion rates
- 💾 **Local Storage** - All data stored locally in JSON format (no cloud required)
- 🎯 **Priority Levels** - High, Medium, Low priority support with color coding
- 🔄 **Filter & Sort** - Filter by status, priority, or tags
- 📝 **Project-Based** - Each directory can have its own task list

---

## 📋 Table of Contents

- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Usage Guide](#-usage-guide)
- [Commands Reference](#-commands-reference)
- [Examples](#-real-world-examples)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Installation

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js

Check your versions:
```bash
node --version
npm --version
```

### Option 1: Clone from GitHub (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/RameshKadariya/taskflow-cli.git

# 2. Navigate to the directory
cd taskflow-cli

# 3. Install dependencies
npm install

# 4. Test it works
node index.js --version
```

### Option 2: Install Globally (Use Anywhere)

After cloning and installing dependencies:

```bash
# Link globally to use 'taskflow' command anywhere
npm link
```

Now you can use `taskflow` instead of `node index.js`:
```bash
taskflow add "My first task"
```

### Option 3: Use Without Installing Globally

If you don't want to install globally, just use:
```bash
node index.js add "My task"
```

---

## 🎬 Quick Start

Get started in 30 seconds:

```bash
# Add your first task
node index.js add "Review pull requests" -p high

# Add more tasks with tags
node index.js add "Update documentation" -p medium -t docs
node index.js add "Fix login bug" -p high -t bug

# See all your tasks
node index.js list

# Mark a task as done
node index.js done 1

# Check your progress
node index.js stats
```

That's it! You're now managing tasks like a pro.

---

## 📖 Usage Guide

### Basic Commands

#### 1️⃣ Add a Task

```bash
# Simple task (default: medium priority)
node index.js add "Complete project documentation"

# With high priority
node index.js add "Fix critical bug" --priority high
node index.js add "Fix critical bug" -p high  # Short version

# With a tag/category
node index.js add "Review pull requests" --tag code-review
node index.js add "Review pull requests" -t code-review  # Short version

# With both priority and tag
node index.js add "Deploy to production" -p high -t deployment
```

**Priority Levels:**
- `high` - 🔴 Urgent tasks (shown in red)
- `medium` - 🟡 Normal tasks (shown in yellow) - **default**
- `low` - 🟢 Can wait (shown in green)

#### 2️⃣ List Tasks

```bash
# Show all tasks
node index.js list

# Show only pending tasks
node index.js list --filter pending
node index.js list -f pending

# Show only completed tasks
node index.js list --filter completed

# Filter by priority
node index.js list --priority high
node index.js list -p high

# Filter by tag
node index.js list --tag bug
node index.js list -t bug

# Combine filters
node index.js list -p high -t security
```

#### 3️⃣ Complete a Task

```bash
# Mark task #1 as done
node index.js done 1

# Mark task #5 as done
node index.js done 5
```

The task will show with a ✓ and strikethrough text.

#### 4️⃣ Delete a Task

```bash
# Delete task #1
node index.js delete 1

# Delete task #3
node index.js delete 3
```

#### 5️⃣ Search Tasks

```bash
# Search for tasks containing "bug"
node index.js search "bug"

# Search for "documentation"
node index.js search "documentation"

# Search works on both task text and tags
node index.js search "security"
```

#### 6️⃣ View Statistics

```bash
# Show task statistics and completion rate
node index.js stats
```

Shows:
- Total tasks
- Completed vs Pending
- Breakdown by priority
- Completion percentage

#### 7️⃣ Clear Completed Tasks

```bash
# Remove all completed tasks
node index.js clear
```

Useful for keeping your task list clean.

#### 8️⃣ Get Help

```bash
# Show all available commands
node index.js --help

# Show help for a specific command
node index.js add --help
node index.js list --help
```

---

## 🎨 Priority Levels Explained

| Priority | Color | When to Use | Example |
|----------|-------|-------------|---------|
| 🔴 **High** | Red | Urgent, blocking issues | "Fix production bug", "Security patch" |
| 🟡 **Medium** | Yellow | Important but not urgent | "Add new feature", "Code review" |
| 🟢 **Low** | Green | Nice to have, can wait | "Refactor old code", "Update docs" |

---

## 📁 Data Storage

Tasks are stored locally in `tasks.json` in your **current directory**.

**This means:**
- Each project/folder can have its own task list
- No cloud sync = complete privacy
- Easy to backup (just copy the JSON file)
- Can be version controlled (add to `.gitignore` if needed)

**Example:**
```
~/projects/my-app/tasks.json          # Tasks for my-app
~/projects/another-project/tasks.json # Tasks for another-project
```

## 🛠️ Commands Reference

| Command | Description | Options |
|---------|-------------|---------|
| `add <task>` | Add a new task | `-p, --priority <level>`, `-t, --tag <tag>` |
| `list` | List all tasks | `-f, --filter <status>`, `-p, --priority <level>`, `-t, --tag <tag>` |
| `done <id>` | Mark task as completed | - |
| `delete <id>` | Delete a task | - |
| `search <query>` | Search tasks | - |
| `stats` | Show statistics | - |
| `clear` | Clear completed tasks | - |

---

## 💡 Real-World Examples

### Morning Workflow
```bash
# Start your day
node index.js add "Check emails" -p high
node index.js add "Daily standup meeting" -p high -t meeting
node index.js add "Review pull requests" -p medium -t code
node index.js list
```

### During Development
```bash
# Found bugs while coding
node index.js add "Login fails on mobile Safari" -p high -t bug
node index.js add "Profile image not uploading" -p medium -t bug
node index.js add "Typo in footer" -p low -t ui

# See all bugs
node index.js list -t bug

# Fixed the critical one
node index.js done 1
```

### Sprint Planning
```bash
# Add sprint tasks
node index.js add "Implement user dashboard" -p high -t feature
node index.js add "Write integration tests" -p medium -t testing
node index.js add "Optimize database queries" -p low -t performance
node index.js add "Update API documentation" -p medium -t docs

# Check high priority items
node index.js list -p high

# Track progress
node index.js stats
```

### End of Day
```bash
# Mark completed tasks
node index.js done 2
node index.js done 4

# Check what's left
node index.js list -f pending

# Clean up completed tasks
node index.js clear
```

### Working on Multiple Projects
```bash
# Frontend project
cd ~/projects/my-frontend
node index.js add "Fix navbar responsive issue" -p high -t ui
node index.js list

# Backend project
cd ~/projects/my-backend
node index.js add "Add authentication middleware" -p high -t security
node index.js list

# Each project has its own tasks!
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/RameshKadariya/taskflow-cli/issues).

### How to Contribute

1. **Fork the repository**
   ```bash
   # Click the 'Fork' button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/taskflow-cli.git
   cd taskflow-cli
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **Make your changes**
   - Add your feature or fix
   - Test it thoroughly
   - Follow the existing code style

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Describe your changes

### Development Setup

```bash
# Clone the repo
git clone https://github.com/RameshKadariya/taskflow-cli.git
cd taskflow-cli

# Install dependencies
npm install

# Test your changes
node index.js add "Test task"
node index.js list
```

### Ideas for Contributions

- 🎨 Add more color themes
- 📅 Add due dates for tasks
- 🔔 Add task reminders
- 📤 Export tasks to different formats (CSV, Markdown)
- 🌐 Add cloud sync option
- 📱 Add task templates
- 🔄 Add recurring tasks
- 📊 More detailed statistics

See [CONTRIBUTING.md](CONTRIBUTING.md) for more details.

---

## � Troubleshooting

### Command not found
If you get "command not found" after `npm link`:
```bash
# Try running with node directly
node index.js add "My task"

# Or check your npm global path
npm config get prefix
```

### Permission errors on npm link
```bash
# On Linux/Mac, you might need sudo
sudo npm link

# Or fix npm permissions (recommended)
# Follow: https://docs.npmjs.com/resolving-eacces-permissions-errors
```

### Tasks not saving
- Make sure you have write permissions in the current directory
- Check if `tasks.json` was created
- Try running with administrator/sudo if needed

### Colors not showing
- Make sure your terminal supports colors
- Try a different terminal (Windows Terminal, iTerm2, etc.)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**What this means:**
- ✅ Use commercially
- ✅ Modify
- ✅ Distribute
- ✅ Private use
- ❌ No liability
- ❌ No warranty

---

## 🌟 Show Your Support

If you find TaskFlow CLI useful:

- ⭐ **Star this repository** on GitHub
- 🐛 **Report bugs** or suggest features via [issues](https://github.com/RameshKadariya/taskflow-cli/issues)
- 🔀 **Fork and contribute** - PRs are welcome!
- 📢 **Share with friends** who live in the terminal

---

## 👨‍💻 Author

**Ramesh Kadariya**

- GitHub: [@RameshKadariya](https://github.com/RameshKadariya)
- Repository: [taskflow-cli](https://github.com/RameshKadariya/taskflow-cli)

---

## 🙏 Acknowledgments

- Built with [Commander.js](https://github.com/tj/commander.js/) for CLI framework
- Styled with [Chalk](https://github.com/chalk/chalk) for terminal colors
- Tables powered by [cli-table3](https://github.com/cli-table/cli-table3)

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/RameshKadariya/taskflow-cli?style=social)
![GitHub forks](https://img.shields.io/github/forks/RameshKadariya/taskflow-cli?style=social)
![GitHub issues](https://img.shields.io/github/issues/RameshKadariya/taskflow-cli)
![GitHub pull requests](https://img.shields.io/github/issues-pr/RameshKadariya/taskflow-cli)

---

<div align="center">

**Built with ❤️ for developers who love the terminal**

[⬆ Back to Top](#-taskflow-cli)

</div>
