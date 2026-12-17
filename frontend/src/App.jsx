import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import DashboardStats from './components/DashboardStats';
import FilterBar from './components/FilterBar';
import TaskCard from './components/TaskCard';
import TaskModal from './components/TaskModal';
import ConfirmDialog from './components/ConfirmDialog';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from './api/taskApi';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // UI states
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Unable to connect to the server. Make sure the backend is running.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleOpenNewModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      setIsSaving(true);
      setError('');
      if (editingTask) {
        const updated = await updateTask(editingTask._id, taskData);
        setTasks((prev) =>
          prev.map((t) => (t._id === updated._id ? updated : t))
        );
      } else {
        const created = await createTask(taskData);
        setTasks((prev) => [created, ...prev]);
      }
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Failed to save task. Please try again.';
      setError(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      setError('');
      const updated = await updateTask(task._id, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t._id === updated._id ? updated : t))
      );
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Failed to update task status.';
      setError(msg);
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      setIsDeleting(true);
      setError('');
      await deleteTask(taskToDelete._id);
      setTasks((prev) => prev.filter((t) => t._id !== taskToDelete._id));
      setTaskToDelete(null);
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Failed to delete task. Please try again.';
      setError(msg);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim());
    const matchesStatus =
      statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="app-layout">
      <Sidebar
        activeFilter={statusFilter}
        onSelectFilter={setStatusFilter}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <header className="top-bar">
          <div className="top-bar-left">
            <button
              className="menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              ☰
            </button>
            <div>
              <h2 className="page-title">Task Dashboard</h2>
              <p className="page-subtitle">
                Organize, prioritize, and track your work
              </p>
            </div>
          </div>
        </header>

        {error && (
          <div className="error-banner" role="alert">
            <span>⚠️ {error}</span>
            <button onClick={() => setError('')} aria-label="Dismiss error">
              ✕
            </button>
          </div>
        )}

        <DashboardStats tasks={tasks} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          onNewTask={handleOpenNewModal}
        />

        {loading ? (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading your tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="state-box empty-state">
            <p className="empty-icon">📝</p>
            <h3>No tasks found</h3>
            <p>
              {tasks.length === 0
                ? 'Get started by creating your first task!'
                : 'Try adjusting your search or filters.'}
            </p>
            {tasks.length === 0 && (
              <button className="btn btn-primary" onClick={handleOpenNewModal}>
                + Create First Task
              </button>
            )}
          </div>
        ) : (
          <section className="task-grid" aria-label="Task list">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggleStatus={handleToggleStatus}
                onEdit={handleOpenEditModal}
                onDelete={setTaskToDelete}
              />
            ))}
          </section>
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        editingTask={editingTask}
        isSaving={isSaving}
      />

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default App;
