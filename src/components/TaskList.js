import React, { useState } from 'react';
import TaskCard from './TaskCard';
import './TaskList.css';

function TaskList({ tasks, onUpdateTask, onDeleteTask, taskCount }) {
  const [expandedId, setExpandedId] = useState(null);

  if (taskCount === 0) {
    return (
      <div className="empty-state">
        <h2>🎉 No tasks yet!</h2>
        <p>Create your first task to get started. You've got this!</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h2>✨ No tasks match your filters</h2>
        <p>Try adjusting your filters or search term</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <div className="task-count">
        📋 Showing {tasks.length} of {taskCount} tasks
      </div>
      <div className="tasks-container">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            isExpanded={expandedId === task.id}
            onToggleExpand={() =>
              setExpandedId(expandedId === task.id ? null : task.id)
            }
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;
