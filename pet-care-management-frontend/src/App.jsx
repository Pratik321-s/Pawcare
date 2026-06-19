import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Public pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Protected pages
import DashboardPage from './pages/protected/DashboardPage';
import PetsListPage from './pages/protected/PetsListPage';
import AddPetPage from './pages/protected/AddPetPage';
import EditPetPage from './pages/protected/EditPetPage';
import PetDetailsPage from './pages/protected/PetDetailsPage';
import AppointmentsListPage from './pages/protected/AppointmentsListPage';
import BookAppointmentPage from './pages/protected/BookAppointmentPage';
import EditAppointmentPage from './pages/protected/EditAppointmentPage';
import AppointmentDetailsPage from './pages/protected/AppointmentDetailsPage';

// 404 page
const NotFoundPage = () => (
  <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-cream-50">
    <div className="text-6xl mb-4 animate-bounce-soft">🐾</div>
    <h1 className="font-display text-4xl text-forest-700 mb-2">404 – Page Not Found</h1>
    <p className="text-forest-500 mb-6">Looks like this paw print leads nowhere.</p>
    <a href="/" className="btn-primary">Go Home</a>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

          {/* Pets */}
          <Route path="/pets" element={<ProtectedRoute><PetsListPage /></ProtectedRoute>} />
          <Route path="/pets/add" element={<ProtectedRoute><AddPetPage /></ProtectedRoute>} />
          <Route path="/pets/edit/:id" element={<ProtectedRoute><EditPetPage /></ProtectedRoute>} />
          <Route path="/pets/:id" element={<ProtectedRoute><PetDetailsPage /></ProtectedRoute>} />

          {/* Appointments */}
          <Route path="/appointments" element={<ProtectedRoute><AppointmentsListPage /></ProtectedRoute>} />
          <Route path="/appointments/book" element={<ProtectedRoute><BookAppointmentPage /></ProtectedRoute>} />
          <Route path="/appointments/edit/:id" element={<ProtectedRoute><EditAppointmentPage /></ProtectedRoute>} />
          <Route path="/appointments/:id" element={<ProtectedRoute><AppointmentDetailsPage /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
