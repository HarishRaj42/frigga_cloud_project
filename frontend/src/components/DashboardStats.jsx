import React from 'react';

const DashboardStats = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <section className="stats-grid" aria-label="Task statistics">
      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-icon stat-icon-total">📋</span>
        </div>
        <p className="stat-value">{totalTasks}</p>
      </div>

      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Completed</span>
          <span className="stat-icon stat-icon-completed">✅</span>
        </div>
        <p className="stat-value">{completedTasks}</p>
      </div>

      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Pending</span>
          <span className="stat-icon stat-icon-pending">⏳</span>
        </div>
        <p className="stat-value">{pendingTasks}</p>
      </div>

      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Completion Rate</span>
          <span className="stat-icon stat-icon-rate">📈</span>
        </div>
        <p className="stat-value">{completionRate}%</p>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
};

export default DashboardStats;
