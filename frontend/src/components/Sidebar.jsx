import React from 'react';

const Sidebar = ({ activeFilter, onSelectFilter, isOpen, onClose }) => {
  const navItems = [
    { id: 'All', label: 'Dashboard & All Tasks', icon: '📋' },
    { id: 'Pending', label: 'Pending Tasks', icon: '⏳' },
    { id: 'Completed', label: 'Completed Tasks', icon: '✅' },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-icon">⚡</span>
            <div>
              <h1 className="brand-title">TaskFlow</h1>
              <p className="brand-subtitle">Task Management</p>
            </div>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-section-label">Overview</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeFilter === item.id ? 'active' : ''}`}
              onClick={() => {
                onSelectFilter(item.id);
                onClose();
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>MERN Stack • v1.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
