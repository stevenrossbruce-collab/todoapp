import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import KanbanBoard from './components/KanbanBoard';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    priority: 'all',
    type: 'all',
    status: 'all',
    dateRange: 'all',
  });
  const [taskTypes, setTaskTypes] = useState([]);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'list'

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const loadedTasks = await window.electron.loadTasks();
      setTasks(loadedTasks);
      extractTaskTypes(loadedTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };

  const saveTasks = async (updatedTasks) => {
    try {
      await window.electron.saveTasks(updatedTasks);
      setTasks(updatedTasks);
      extractTaskTypes(updatedTasks);
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  };

  const extractTaskTypes = (taskList) => {
    const types = [...new Set(taskList.map(t => t.type).filter(Boolean))];
    setTaskTypes(types);
  };

  const addTask = (newTask) => {
    const task = {
      id: Date.now(),
      ...newTask,
      createdAt: new Date().toISOString(),
    };
    const updatedTasks = [...tasks, task];
    saveTasks(updatedTasks);
  };

  const updateTask = (id, updatedData) => {
    const updatedTasks = tasks.map(t => (t.id === id ? { ...t, ...updatedData } : t));
    saveTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(t => t.id !== id);
    saveTasks(updatedTasks);
  };

  const getFilteredTasks = () => {
    return tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(filters.search.toLowerCase()));

      const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
      const matchesType = filters.type === 'all' || task.type === filters.type;
      const matchesStatus = filters.status === 'all' || task.status === filters.status;

      let matchesDateRange = true;
      if (filters.dateRange !== 'all') {
        const taskDate = new Date(task.dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const endOfWeek = new Date(today);
        endOfWeek.setDate(endOfWeek.getDate() + (6 - today.getDay()));

        const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

        if (filters.dateRange === 'today') {
          matchesDateRange = taskDate.toDateString() === today.toDateString();
        } else if (filters.dateRange === 'week') {
          matchesDateRange = taskDate >= today && taskDate <= endOfWeek;
        } else if (filters.dateRange === 'month') {
          matchesDateRange = taskDate >= today && taskDate <= endOfMonth;
        }
      }

      return matchesSearch && matchesPriority && matchesType && matchesStatus && matchesDateRange;
    });
  };

  const sortedTasks = getFilteredTasks().sort((a, b) => {
    const dateA = new Date(a.dueDate);
    const dateB = new Date(b.dueDate);
    return dateA - dateB;
  });

  const exportTasks = async () => {
    try {
      const result = await window.electron.exportTasks(
        tasks,
        `tasks-${new Date().toISOString().split('T')[0]}.json`
      );
      if (result.success) {
        alert(`Tasks exported to ${result.path}`);
      } else {
        alert(`Export failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Board</h1>
        <p>Manage your tasks efficiently with IDOX</p>
      </header>

      <main className="app-main">
        <div className="container">
          <TaskForm onAddTask={addTask} taskTypes={taskTypes} />
          <FilterBar filters={filters} setFilters={setFilters} taskTypes={taskTypes} />
          <div className="action-buttons">
            <button 
              onClick={() => setViewMode(viewMode === 'kanban' ? 'list' : 'kanban')} 
              className="btn"
              style={{ background: '#0066cc', color: 'white' }}
            >
              {viewMode === 'kanban' ? '📋 List View' : '📊 Board View'}
            </button>
            <button onClick={exportTasks} className="btn btn-export">
              📥 Export Tasks
            </button>
          </div>
          {viewMode === 'kanban' ? (
            <KanbanBoard
              tasks={sortedTasks}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          ) : (
            <TaskList
              tasks={sortedTasks}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
              taskCount={tasks.length}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
