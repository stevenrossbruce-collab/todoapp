import React, { useState } from 'react';
import './TaskForm.css';

function TaskForm({ onAddTask, taskTypes }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    type: '',
    status: 'Todo',
  });

  const [newType, setNewType] = useState('');
  const [showNewType, setShowNewType] = useState(false);

  const priorities = ['Low', 'Medium', 'High', 'Urgent'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    let typeToAdd = formData.type;
    if (showNewType && newType.trim()) {
      typeToAdd = newType.trim();
      setNewType('');
      setShowNewType(false);
    }

    onAddTask({
      ...formData,
      type: typeToAdd,
    });

    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'Medium',
      type: '',
      status: 'Todo',
    });
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="task-form">
      <h2>➕ Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Task Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What do you need to do?"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details..."
              rows="2"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              min={minDate}
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              {priorities.map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Todo">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Complete">Complete</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category/Type</label>
            {!showNewType ? (
              <div className="type-select">
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="">Select or create category</option>
                  {taskTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn-new-type"
                  onClick={() => setShowNewType(true)}
                  title="Create new category"
                >
                  +
                </button>
              </div>
            ) : (
              <div className="type-input">
                <input
                  type="text"
                  value={newType}
                  onChange={e => setNewType(e.target.value)}
                  placeholder="New category name"
                  autoFocus
                />
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setShowNewType(false);
                    setNewType('');
                  }}
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        </div>

        <button type="submit" className="btn-submit">
          ✨ Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
