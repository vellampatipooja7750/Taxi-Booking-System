import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/taxis', icon: '🚖', label: 'Taxis' },
  { to: '/customers', icon: '👥', label: 'Customers' },
  { to: '/bookings', icon: '📋', label: 'Bookings' },
  { to: '/bookings/new', icon: '➕', label: 'Book Taxi' },
  { to: '/tracking', icon: '📡', label: 'Live GPS Tracking' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className={`sidebar${sidebarOpen ? '' : ' sidebar--collapsed'}`}>
        <div className="sidebar__header">
          <span className="sidebar__logo">🚕</span>
          {sidebarOpen && <span className="sidebar__title">TaxiBook</span>}
          <button
            className="sidebar__toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Toggle sidebar"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        <nav className="sidebar__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
              }
              title={item.label}
            >
              <span className="sidebar__icon">{item.icon}</span>
              {sidebarOpen && <span className="sidebar__label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          {sidebarOpen && (
            <div className="sidebar__user">
              <div className="sidebar__avatar">
                {user?.username?.[0]?.toUpperCase() ?? 'U'}
              </div>
              <div className="sidebar__user-info">
                <span className="sidebar__username">{user?.username}</span>
                <span className="sidebar__role badge">{user?.role}</span>
              </div>
            </div>
          )}
          <button className="btn btn--ghost btn--sm" onClick={handleLogout} title="Logout">
            🚪 {sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
