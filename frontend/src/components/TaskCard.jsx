import React from 'react';

const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const isCompleted = task.status === 'Completed';

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = () => {
    if (!task.dueDate || isCompleted) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(task.dueDate) < today;
  };

  const priorityClass = `badge badge-${task.priority.toLowerCase()}`;

  return (
    <article className={`task-card ${isCompleted ? 'task-completed' : ''}`}>
      <div className="task-card-top">
        <div className="task-badges">
          <span className={priorityClass}>{task.priority}</span>
          <span
            className={`status-pill ${
              isCompleted ? 'status-completed' : 'status-pending'
            }`}
          >
            {task.status}
          </span>
        </div>
        <button
          className={`toggle-btn ${isCompleted ? 'completed' : ''}`}
          onClick={() => onToggleStatus(task)}
          title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          aria-label={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
        >
          {isCompleted ? '✓' : ''}
        </button>
      </div>

      <h3 className="task-title">{task.title}</h3>
      <p className="task-description">
        {task.description || 'No description provided.'}
      </p>

      <div className="task-card-footer">
        <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
          📅 {formatDate(task.dueDate)}
          {isOverdue() ? ' (Overdue)' : ''}
        </span>

        <div className="task-actions">
          <button
            className="btn-icon"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label={`Edit ${task.title}`}
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-icon-danger"
            onClick={() => onDelete(task)}
            title="Delete task"
            aria-label={`Delete ${task.title}`}
          >
            🗑️
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
