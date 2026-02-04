import React from 'react';
import TaskCard from './TaskCard';

function KanbanBoard({ tasks, onUpdateTask, onDeleteTask }) {
  const groupTasksByDueDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(endOfWeek.getDate() + (6 - today.getDay()));

    const endOfNextWeek = new Date(endOfWeek);
    endOfNextWeek.setDate(endOfNextWeek.getDate() + 7);

    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const groups = {
      today: { title: 'Due Today', tasks: [] },
      thisWeek: { title: 'Due This Week', tasks: [] },
      nextWeek: { title: 'Due Next Week', tasks: [] },
      thisMonth: { title: 'Due This Month', tasks: [] },
      later: { title: 'Due Later', tasks: [] },
      noDueDate: { title: 'No Due Date', tasks: [] },
    };

    tasks.forEach(task => {
      if (!task.dueDate) {
        groups.noDueDate.tasks.push(task);
      } else {
        const taskDate = new Date(task.dueDate);
        taskDate.setHours(0, 0, 0, 0);

        if (taskDate.getTime() === today.getTime()) {
          groups.today.tasks.push(task);
        } else if (taskDate > today && taskDate <= endOfWeek) {
          groups.thisWeek.tasks.push(task);
        } else if (taskDate > endOfWeek && taskDate <= endOfNextWeek) {
          groups.nextWeek.tasks.push(task);
        } else if (taskDate > endOfNextWeek && taskDate <= endOfMonth) {
          groups.thisMonth.tasks.push(task);
        } else if (taskDate > endOfMonth) {
          groups.later.tasks.push(task);
        }
      }
    });

    return groups;
  };

  const groupedTasks = groupTasksByDueDate();
  const columnOrder = ['today', 'thisWeek', 'nextWeek', 'thisMonth', 'later', 'noDueDate'];

  return (
    <div className="kanban-board">
      {columnOrder.map(columnKey => {
        const column = groupedTasks[columnKey];
        return (
          <div key={columnKey} className="kanban-column">
            <div className="kanban-column-header">
              <div className="kanban-column-title">{column.title}</div>
              <div className="kanban-column-count">{column.tasks.length} task{column.tasks.length !== 1 ? 's' : ''}</div>
            </div>
            <div className="kanban-column-content">
              {column.tasks.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                  No tasks
                </div>
              ) : (
                column.tasks.map(task => (
                  <div key={task.id} className="kanban-card">
                    <div className="kanban-card-title">{task.title}</div>
                    <div className="kanban-card-meta">
                      {task.priority && (
                        <span className={`kanban-card-priority kanban-card-priority-${task.priority}`}>
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                      )}
                      {task.type && (
                        <span style={{ padding: '2px 6px', background: '#e3f2fd', color: '#0066cc', borderRadius: '3px', fontSize: '0.75rem', fontWeight: '500' }}>
                          {task.type}
                        </span>
                      )}
                      {task.status && (
                        <span style={{ padding: '2px 6px', background: '#f0f0f0', color: '#666', borderRadius: '3px', fontSize: '0.75rem', fontWeight: '500' }}>
                          {task.status}
                        </span>
                      )}
                    </div>
                    {task.description && (
                      <div style={{ marginTop: '8px', fontSize: '0.85rem', color: '#666', lineHeight: '1.4' }}>
                        {task.description}
                      </div>
                    )}
                    <div style={{ marginTop: '10px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => onUpdateTask(task.id, { status: task.status === 'completed' ? 'pending' : 'completed' })}
                        style={{
                          padding: '4px 8px',
                          fontSize: '0.75rem',
                          background: task.status === 'completed' ? '#4caf50' : '#ffc107',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        {task.status === 'completed' ? '✓ Done' : 'Mark Done'}
                      </button>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        style={{
                          padding: '4px 8px',
                          fontSize: '0.75rem',
                          background: '#f44336',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KanbanBoard;
