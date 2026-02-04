# ToDoApp

A bright and cheerful to-do list manager built with **Electron** and **React**. Manage tasks with priorities, categories, due dates, and persistent file storage.

## Features

✨ **Task Management**
- Create, read, update, and delete tasks
- Mark tasks as To Do, In Progress, or Complete
- Task status with visual indicators

🎯 **Prioritization & Categorization**
- Priority levels: Low, Medium, High, Urgent
- User-defined task categories/types
- Easy filtering and sorting

📅 **Date Management**
- Set and track due dates
- Group tasks by date range (Today, This Week, This Month)
- Overdue task highlighting

🔍 **Smart Filtering & Search**
- Search by title or description
- Filter by priority, category, status, and date range
- Quick reset filters button

💾 **Data Persistence**
- Automatic saving to local file system
- Export tasks as JSON

📱 **Responsive Design**
- Works on desktop and tablets
- Mobile-friendly interface
- Smooth animations and transitions

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Required packages will be installed:**
   - `react` & `react-dom` - UI framework
   - `electron` - Desktop framework
   - `electron-builder` - Build/packaging
   - `concurrently` - Run multiple commands
   - `wait-on` - Wait for development server

## Development

Start the app in development mode:

```bash
npm start
```

This will:
- Start the React development server on `http://localhost:3000`
- Launch the Electron app that connects to it
- Open DevTools for debugging

## Building

Create a distributable package:

```bash
npm run build
```

This will:
- Build the React app for production
- Package everything into an Electron app
- Create an installer in the `dist/` folder

## Project Structure

```
├── public/
│   ├── index.html           # Main HTML file
│   ├── electron.js          # Electron main process
│   └── preload.js           # Electron preload/context bridge
├── src/
│   ├── index.js            # React entry point
│   ├── index.css           # Global styles
│   ├── App.js              # Main app component
│   ├── App.css             # App styles
│   └── components/
│       ├── TaskForm.js      # Add task form
│       ├── TaskForm.css
│       ├── TaskList.js      # Task list display
│       ├── TaskList.css
│       ├── TaskCard.js      # Individual task card
│       ├── TaskCard.css
│       ├── FilterBar.js     # Filter and search
│       └── FilterBar.css
├── package.json            # Project configuration
└── README.md              # This file
```

## How It Works

### Data Flow

1. **React Component** → Updates task state
2. **Electron IPC** → Sends data to main process
3. **File System** → Saves to `userData/data/tasks.json`
4. **Load on Startup** → Reads from file and populates app

### Key Features Explained

**Task Status States:**
- 📝 **To Do** - Not yet started
- ⏳ **In Progress** - Currently working on it
- ✅ **Complete** - Finished

**Priority Colors:**
- 🟢 Low (Light Green)
- 🟡 Medium (Gold)
- 🟠 High (Orange)
- 🔴 Urgent (Red-Orange)

**Date Grouping:**
- Tasks are automatically sorted by due date
- Quick filter buttons for common date ranges
- Overdue indicator when due date has passed

## Technologies

- **React 18** - UI framework
- **Electron 27** - Desktop framework
- **CSS3** - Modern styling with gradients and animations
- **Node.js** - File system access

## Notes

- Tasks are stored locally in your user data directory
- No internet connection required
- All data stays on your computer
- Export your tasks regularly for backup

## Future Enhancements

- Dark mode theme
- Recurring tasks
- Task reminders/notifications
- Multiple task lists
- Data sync across devices
- Desktop notifications

---

Built with ❤️ for productivity and joy!
