import React, { useState } from 'react';
import './TaskCard.css';

function TaskCard({ task, isExpanded, onToggleExpand, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(task);

  const priorityColors = {
    Low: '#90EE90',
    Medium: '#FFD700',
    High: '#FF8C00',
    Urgent: '#FF4500',
  };

  const statusEmojis = {
    Todo: '📝',
    'In Progress': '⏳',
    Complete: '✅',
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntilDue = (dateString) => {
    if (!dateString) return null;
    const dueDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    const diff = dueDate - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const handleStatusChange = (newStatus) => {
    onUpdateTask(task.id, { status: newStatus });
  };

  const handleEditChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveEdit = () => {
    onUpdateTask(task.id, editData);
    setIsEditing(false);
  };

  const daysUntil = getDaysUntilDue(task.dueDate);
  const isOverdue = daysUntil !== null && daysUntil < 0;
  const isDueToday = daysUntil === 0;

  return (
    <div className={`task-card ${task.status.toLowerCase().replace(' ', '-')} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-card-header">
        <div className="task-title-section">
          <button
            className="checkbox-btn"
            onClick={() =>
              handleStatusChange(task.status === 'Complete' ? 'Todo' : 'Complete')
            }
            title="Toggle completion"
          >
            {task.status === 'Complete' ? '✓' : '○'}
          </button>
          {!isEditing && (
            <>
              <h3 className={task.status === 'Complete' ? 'completed' : ''}>
                {task.title}
              </h3>
              <span className="status-badge">{statusEmojis[task.status]} {task.status}</span>
            </>
          )}
          {isEditing && (
            <input
              type="text"
              value={editData.title}
              onChange={(e) => handleEditChange('title', e.target.value)}
              className="edit-input"
              autoFocus
            />
          )}
        </div>

        <div className="task-actions">
          {!isEditing && (
            <>
              <button
                className="btn-small btn-edit"
                onClick={() => {
                  setIsEditing(true);
                  setEditData(task);
                }}
                title="Edit task"
              >
                ✏️
              </button>
              <button
                className="btn-small btn-delete"
                onClick={() => onDeleteTask(task.id)}
                title="Delete task"
              >
                🗑️
              </button>
              <button
                className="btn-expand"
                onClick={onToggleExpand}
                title="Toggle details"
              >
                {isExpanded ? '▼' : '▶'}
              </button>
            </>
          )}
          {isEditing && (
            <>
              <button
                className="btn-small btn-save"
                onClick={handleSaveEdit}
                title="Save changes"
              >
                💾
              </button>
              <button
                className="btn-small btn-cancel"
                onClick={() => {
                  setIsEditing(false);
                  setEditData(task);
                }}
                title="Cancel edit"
              >
                ✕
              </button>
            </>
          )}
        </div>
      </div>

      <div className="task-meta">
        <div className="priority-badge" style={{ backgroundColor: priorityColors[task.priority] }}>
          {task.priority}
        </div>
        {task.type && <span className="category-badge">{task.type}</span>}
        {task.dueDate && (
          <span className={`date-badge ${isDueToday ? 'due-today' : ''} ${isOverdue ? 'overdue' : ''}`}>
            📅 {formatDate(task.dueDate)}
            {daysUntil !== null && (
              <span className="days-until">
                {isOverdue ? `(${Math.abs(daysUntil)} days overdue)` : `(in ${daysUntil} days)`}
              </span>
            )}
          </span>
        )}
      </div>

      {isExpanded && (
        <div className="task-details">
          {task.description && (
            <div className="detail-section">
              <label>Description:</label>
              {!isEditing && <p>{task.description}</p>}
              {isEditing && (
                <textarea
                  value={editData.description}
                  onChange={(e) => handleEditChange('description', e.target.value)}
                  rows="3"
                  className="edit-textarea"
                />
              )}
            </div>
          )}

          <div className="detail-section">
            <label>Status:</label>
            {!isEditing ? (
              <div className="status-buttons">
                {['Todo', 'In Progress', 'Complete'].map(status => (
                  <button
                    key={status}
                    className={`status-btn ${task.status === status ? 'active' : ''}`}
                    onClick={() => handleStatusChange(status)}
                  >
                    {statusEmojis[status]} {status}
                  </button>
                ))}
              </div>
            ) : (
              <select
                value={editData.status}
                onChange={(e) => handleEditChange('status', e.target.value)}
                className="edit-select"
              >
                <option value="Todo">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Complete">Complete</option>
              </select>
            )}
          </div>

          <div className="detail-section">
            <label>Priority:</label>
            {!isEditing ? (
              <span style={{ backgroundColor: priorityColors[task.priority], padding: '5px 10px', borderRadius: '5px', display: 'inline-block' }}>
                {task.priority}
              </span>
            ) : (
              <select
                value={editData.priority}
                onChange={(e) => handleEditChange('priority', e.target.value)}
                className="edit-select"
              >
                {['Low', 'Medium', 'High', 'Urgent'].map(p => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            )}
          </div>

          {(task.dueDate || isEditing) && (
            <div className="detail-section">
              <label>Due Date:</label>
              {!isEditing ? (
                <span>{formatDate(task.dueDate)}</span>
              ) : (
                <input
                  type="date"
                  value={editData.dueDate}
                  onChange={(e) => handleEditChange('dueDate', e.target.value)}
                  className="edit-input"
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskCard;
