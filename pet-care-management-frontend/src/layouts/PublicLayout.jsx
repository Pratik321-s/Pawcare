import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicLayout = ({ children }) => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-cream-50 bg-texture">
      {/* Navbar */}
      <nav className="sticky-top bg-white-90 backdrop-blur-md border-bottom border-forest-100 shadow-sm">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="d-flex align-items-center justify-content-between h-16">
            {/* Logo */}
            <Link to="/" className="d-flex align-items-center gap-2">
              <div className="w-9 h-9 bg-forest-700 rounded-xl d-flex align-items-center justify-center text-lg shadow-sm">
                🐾
              </div>
              <span className="font-display text-xl text-forest-800 font-semibold">PawCare</span>
            </Link>

            {/* Desktop Nav */}
            <div className="d-none d-md-flex align-items-center gap-4">
              <NavLink to="/" end className={({ isActive }) => `text-sm font-medium transition-colors text-decoration-none ${isActive ? 'text-forest-700' : 'text-forest-500 hover:text-forest-700'}`}>Home</NavLink>
              <NavLink to="/about" className={({ isActive }) => `text-sm font-medium transition-colors text-decoration-none ${isActive ? 'text-forest-700' : 'text-forest-500 hover:text-forest-700'}`}>About</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `text-sm font-medium transition-colors text-decoration-none ${isActive ? 'text-forest-700' : 'text-forest-500 hover:text-forest-700'}`}>Contact</NavLink>
            </div>

            {/* Auth buttons */}
            <div className="d-none d-md-flex align-items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="btn-secondary text-sm py-2 px-3">Dashboard</Link>
                  <button onClick={handleLogout} className="btn-outline text-sm py-2 px-3">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary text-sm py-2 px-3">Login</Link>
                  <Link to="/register" className="btn-primary text-sm py-2 px-3">Get Started</Link>
                </>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="d-md-none w-9 h-9 d-flex align-items-center justify-content-center rounded-2 hover:bg-forest-50 border-0 bg-transparent"
            >
              <span className="text-forest-700 text-lg">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="d-md-none border-top border-forest-100 bg-white px-3 py-3 d-flex flex-column gap-2 animate-slide-up">
            <Link to="/" onClick={() => setMenuOpen(false)} className="d-block py-2 text-sm fw-medium text-forest-700 text-decoration-none">Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="d-block py-2 text-sm fw-medium text-forest-700 text-decoration-none">About</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)} className="d-block py-2 text-sm fw-medium text-forest-700 text-decoration-none">Contact</Link>
            <div className="pt-2 border-top border-forest-100 d-flex flex-column gap-2">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="btn-secondary text-sm text-center">Dashboard</Link>
                  <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="btn-outline text-sm">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary text-sm text-center">Login</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-sm text-center">Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main content */}
      <main className="flex-grow-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-forest-900 text-cream-100 mt-5 py-5">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="w-9 h-9 bg-forest-600 rounded-xl d-flex align-items-center justify-center text-lg">🐾</div>
                <span className="font-display text-xl text-cream-100">PawCare</span>
              </div>
              <p className="text-forest-300 text-sm leading-relaxed">
                Your trusted partner in pet care management. Keep your furry friends happy and healthy.
              </p>
            </div>
            <div className="col-12 col-md-4">
              <h4 className="fw-semibold text-cream-200 mb-3 fs-5">Quick Links</h4>
              <ul className="list-unstyled d-flex flex-column gap-2 text-sm">
                <li><Link to="/" className="text-forest-300 hover:text-cream-100 text-decoration-none transition-colors">Home</Link></li>
                <li><Link to="/about" className="text-forest-300 hover:text-cream-100 text-decoration-none transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-forest-300 hover:text-cream-100 text-decoration-none transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div className="col-12 col-md-4">
              <h4 className="fw-semibold text-cream-200 mb-3 fs-5">Services</h4>
              <ul className="list-unstyled d-flex flex-column gap-2 text-sm text-forest-300">
                <li>🐾 Pet Management</li>
                <li>📅 Appointment Booking</li>
                <li>💊 Health Tracking</li>
                <li>✂️ Grooming Services</li>
              </ul>
            </div>
          </div>
          <div className="border-top border-forest-700 mt-4 pt-4 text-center text-forest-400 text-sm">
            © {new Date().getFullYear()} PawCare. Made with ❤️ for pet lovers.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
