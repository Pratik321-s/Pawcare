import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', icon: '🏠', label: 'Dashboard', end: true },
  { to: '/pets', icon: '🐾', label: 'My Pets' },
  { to: '/pets/add', icon: '➕', label: 'Add Pet' },
  { to: '/appointments', icon: '📅', label: 'Appointments' },
  { to: '/appointments/book', icon: '🗓️', label: 'Book Appointment' },
];

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-4 border-bottom border-forest-700">
        <Link to="/dashboard" className="d-flex align-items-center gap-2 text-decoration-none">
          <div className="w-9 h-9 bg-forest-600 rounded-xl d-flex align-items-center justify-center text-lg">🐾</div>
          <span className="font-display text-xl text-cream-100">PawCare</span>
        </Link>
      </div>

      {/* User info */}
      <div className="p-3 border-bottom border-forest-700">
        <div className="d-flex align-items-center gap-2 bg-forest-700-50 rounded-xl p-3">
          <div className="w-9 h-9 bg-terra-500 rounded-circle d-flex align-items-center justify-content-center text-white fw-semibold text-sm uppercase">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-cream-100 text-sm font-medium truncate mb-0">{user?.fullName}</p>
            <p className="text-forest-400 text-xs truncate mb-0">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="p-3 flex-grow-1 overflow-y-auto d-flex flex-column gap-1">
        {navItems.map(({ to, icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `d-flex align-items-center gap-3 px-3 py-2.5 rounded-xl text-sm fw-medium transition-all text-decoration-none ${isActive
                ? 'bg-forest-600 text-white shadow-sm'
                : 'text-forest-200 hover:text-white hover-bg-forest-700-60'
              }`
            }
          >
            <span className="text-base">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-top border-forest-700 d-flex flex-column gap-1">
        <Link to="/" className="d-flex align-items-center gap-3 px-3 py-2.5 rounded-xl text-sm fw-medium text-forest-300 hover:text-white hover-bg-forest-700-60 transition-all text-decoration-none">
          <span>🌐</span> Home
        </Link>
        <button
          onClick={handleLogout}
          className="w-100 d-flex align-items-center gap-3 px-3 py-2.5 rounded-xl text-sm fw-medium text-forest-300 hover:text-red-300 hover-bg-red-900-30 transition-all border-0 bg-transparent"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-vh-100 d-flex bg-cream-100">
      {/* Desktop Sidebar */}
      <aside className="d-none d-lg-flex flex-column w-64 bg-forest-900 position-fixed top-0 bottom-0 start-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="position-fixed top-0 bottom-0 start-0 end-0 z-50 d-lg-none">
          <div className="position-absolute top-0 bottom-0 start-0 end-0 bg-forest-950-50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="position-absolute start-0 top-0 bottom-0 w-72 bg-forest-900 d-flex flex-column shadow-warm-lg">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-grow-1 lg-ml-64 d-flex flex-column min-vh-100">
        {/* Top bar */}
        <header className="sticky-top bg-white border-bottom border-forest-100 shadow-sm">
          <div className="d-flex align-items-center justify-content-between px-3 px-sm-4 h-16">
            <div className="d-flex align-items-center gap-2">
              <button
                onClick={() => setSidebarOpen(true)}
                className="d-lg-none w-9 h-9 d-flex align-items-center justify-content-center rounded-2 hover:bg-forest-50 border-0 bg-transparent"
              >
                <span className="text-forest-700">☰</span>
              </button>
              <div className="d-none d-sm-block">
                <p className="text-forest-800 text-sm font-medium mb-0">Welcome back, <span className="text-forest-700 fw-semibold">{user?.fullName?.split(' ')[0]}</span> 👋</p>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Link to="/pets/add" className="btn-primary text-xs py-2 px-3 d-none d-sm-flex align-items-center gap-1 text-decoration-none">
                <span>➕</span> Add Pet
              </Link>
              <div className="w-8 h-8 bg-terra-500 rounded-circle d-flex align-items-center justify-content-center text-white text-xs fw-semibold uppercase">
                {user?.fullName?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-grow-1 p-3 p-sm-4 p-md-5 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
