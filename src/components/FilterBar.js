import React from 'react';
import './FilterBar.css';

function FilterBar({ filters, setFilters, taskTypes }) {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearchChange = (e) => {
    setFilters(prev => ({
      ...prev,
      search: e.target.value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      priority: 'all',
      type: 'all',
      status: 'all',
      dateRange: 'all',
    });
  };

  return (
    <div className="filter-bar">
      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={filters.search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label>Priority</label>
          <select name="priority" value={filters.priority} onChange={handleFilterChange}>
            <option value="all">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Category</label>
          <select name="type" value={filters.type} onChange={handleFilterChange}>
            <option value="all">All Categories</option>
            {taskTypes.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <select name="status" value={filters.status} onChange={handleFilterChange}>
            <option value="all">All Statuses</option>
            <option value="Todo">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Complete">Complete</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Due Date</label>
          <select name="dateRange" value={filters.dateRange} onChange={handleFilterChange}>
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      <button onClick={resetFilters} className="btn-reset">
        🔄 Reset Filters
      </button>
    </div>
  );
}

export default FilterBar;
