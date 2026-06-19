import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { petService } from '../../services/petService';
import { appointmentService } from '../../services/appointmentService';
import { formatDate, formatTime, getStatusBadge } from '../../utils/helpers';

const StatCard = ({ icon, label, value, color, to }) => (
  <Link to={to} className="stat-card group text-decoration-none col">
    <div className="d-flex align-items-center justify-content-between mb-3">
      <div className={`w-12 h-12 ${color} rounded-2xl d-flex align-items-center justify-center text-2xl transition-transform`}>
        {icon}
      </div>
      <span className="text-forest-300 text-xs fw-medium uppercase tracking-wider">View all →</span>
    </div>
    <div className="font-display text-3xl text-forest-800 fw-bold mb-1">{value}</div>
    <div className="text-forest-500 text-sm">{label}</div>
  </Link>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [petsData, apptData] = await Promise.all([
          petService.getAll(),
          appointmentService.getAll(),
        ]);
        setPets(petsData);
        setAppointments(apptData);
      } catch (err) {
        toast.error('Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const upcoming = appointments.filter(a => a.appointmentDate >= today && a.status !== 'CANCELLED');

  if (loading) {
    return (
      <DashboardLayout>
        <div className="d-flex align-items-center justify-content-center h-64">
          <LoadingSpinner size="lg" text="Loading dashboard..." />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Welcome */}
      <div className="mb-4 animate-fade-in">
        <h1 className="font-display text-3xl text-forest-800">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'},{' '}
          <span className="text-forest-600">{user?.fullName?.split(' ')[0]}</span>! 👋
        </h1>
        <p className="text-forest-500 mt-1">Here's what's happening with your pets today.</p>
      </div>

      {/* Stats */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 mb-4 animate-slide-up">
        <StatCard icon="🐾" label="Total Pets" value={pets.length} color="bg-forest-50" to="/pets" />
        <StatCard icon="📅" label="Total Appointments" value={appointments.length} color="bg-blue-50" to="/appointments" />
        <StatCard icon="⏰" label="Upcoming" value={upcoming.length} color="bg-amber-50" to="/appointments" />
        <StatCard
          icon="✅"
          label="Completed"
          value={appointments.filter(a => a.status === 'COMPLETED').length}
          color="bg-emerald-50"
          to="/appointments"
        />
      </div>

      <div className="row g-4">
        {/* Recent Pets */}
        <div className="col-12 col-lg-6">
          <div className="card p-4 h-100 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="font-display text-lg text-forest-800 mb-0">My Pets</h2>
              <Link to="/pets" className="text-forest-600 text-xs fw-medium hover-underline text-decoration-none">View all →</Link>
            </div>
            {pets.length === 0 ? (
              <div className="text-center py-5">
                <div className="text-4xl mb-2">🐾</div>
                <p className="text-forest-500 text-sm mb-3">No pets yet</p>
                <Link to="/pets/add" className="btn-primary text-xs py-2 px-4">Add your first pet</Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {pets.slice(0, 4).map((pet) => (
                  <Link key={pet.id} to={`/pets/${pet.id}`} className="d-flex align-items-center gap-3 p-3 rounded-xl hover-bg-forest-50 transition-colors group text-decoration-none">
                    <div className="w-10 h-10 bg-forest-100 rounded-xl d-flex align-items-center justify-center text-xl transition-transform">🐕</div>
                    <div className="flex-grow-1 min-w-0">
                      <p className="fw-medium text-forest-800 text-sm text-truncate mb-0">{pet.name}</p>
                      <p className="text-forest-500 text-xs mb-0">{pet.breed} · {pet.gender} · {pet.age}yr</p>
                    </div>
                    <span className="text-forest-300 transition-colors group-hover-text-forest-600">→</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="col-12 col-lg-6">
          <div className="card p-4 h-100 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="font-display text-lg text-forest-800 mb-0">Upcoming Appointments</h2>
              <Link to="/appointments" className="text-forest-600 text-xs fw-medium hover-underline text-decoration-none">View all →</Link>
            </div>
            {upcoming.length === 0 ? (
              <div className="text-center py-5">
                <div className="text-4xl mb-2">📅</div>
                <p className="text-forest-500 text-sm mb-3">No upcoming appointments</p>
                <Link to="/appointments/book" className="btn-primary text-xs py-2 px-4">Book appointment</Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {upcoming.slice(0, 4).map((appt) => (
                  <Link key={appt.id} to={`/appointments/${appt.id}`} className="d-flex align-items-center gap-3 p-3 rounded-xl hover-bg-forest-50 transition-colors group text-decoration-none">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl d-flex align-items-center justify-center text-xl">🗓️</div>
                    <div className="flex-grow-1 min-w-0">
                      <p className="fw-medium text-forest-800 text-sm text-truncate mb-0">{appt.serviceType} – {appt.petName}</p>
                      <p className="text-forest-500 text-xs mb-0">{formatDate(appt.appointmentDate)} · {formatTime(appt.appointmentTime)}</p>
                    </div>
                    <span className={getStatusBadge(appt.status)}>{appt.status}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
