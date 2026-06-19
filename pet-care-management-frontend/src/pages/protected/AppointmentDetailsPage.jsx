import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/appointmentService';
import { formatDate, formatTime, getStatusBadge } from '../../utils/helpers';

const AppointmentDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [appt, setAppt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    appointmentService.getById(id)
      .then(setAppt)
      .catch(() => { toast.error('Appointment not found.'); navigate('/appointments'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    try {
      await appointmentService.delete(id);
      toast.success('Appointment deleted.');
      navigate('/appointments');
    } catch {
      toast.error('Failed to delete appointment.');
      setShowDelete(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const updated = await appointmentService.updateStatus(appt.id, newStatus);
      setAppt(updated);
      toast.success(`Appointment status updated to ${newStatus}. 🐾`);
    } catch {
      toast.error('Failed to update appointment status.');
    }
  };

  if (loading) {
    return <DashboardLayout><div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" /></div></DashboardLayout>;
  }

  if (!appt) return null;

  const serviceIcons = {
    Grooming: '✂️',
    Vaccination: '💉',
    'Check-up': '🩺',
    'Dental Cleaning': '🦷',
    Surgery: '🏥',
    Boarding: '🏡',
    Training: '🎓',
    'Emergency Care': '🚨',
  };

  return (
    <DashboardLayout>
      <PageHeader title="Appointment Details" subtitle={`#APT-${appt.id}`} backTo="/appointments" backLabel="Back to Appointments" />

      <div className="max-w-2xl w-100">
        <div className="card overflow-hidden">
          {/* Header band */}
          <div className={`p-4 ${appt.status === 'CANCELLED' ? 'bg-red-600' : appt.status === 'COMPLETED' ? 'bg-blue-600' : 'bg-forest-700'} text-white`}>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-3">
                <span className="text-4xl">{serviceIcons[appt.serviceType] || '🗓️'}</span>
                <div>
                  <h2 className="font-display text-xl mb-0">{appt.serviceType}</h2>
                  <p className="text-white-70 text-sm mb-0">for {appt.petName}</p>
                </div>
              </div>
              <span className={getStatusBadge(appt.status)}>{appt.status}</span>
            </div>
          </div>

          <div className="p-4 d-flex flex-column gap-1">
            {[
              { label: 'Pet', value: appt.petName, icon: '🐾', to: `/pets/${appt.petId}` },
              { label: 'Date', value: formatDate(appt.appointmentDate), icon: '📅' },
              { label: 'Time', value: formatTime(appt.appointmentTime), icon: '🕐' },
              { label: 'Service', value: appt.serviceType, icon: '🩺' },
              { label: 'Status', value: appt.status, icon: '📌' },
              { label: 'Notes', value: appt.notes || 'No notes', icon: '📝' },
            ].map(item => (
              <div key={item.label} className="d-flex align-items-start gap-4 py-3 border-bottom border-forest-50 last:border-0">
                <span className="text-xl w-7 flex-shrink-0">{item.icon}</span>
                <span className="text-forest-500 text-sm w-24 flex-shrink-0">{item.label}</span>
                {item.to ? (
                  <Link to={item.to} className="text-forest-700 fw-medium text-sm hover-underline text-decoration-none">{item.value}</Link>
                ) : (
                  <span className="text-forest-800 fw-medium text-sm italic={item.label === 'Notes'}">{item.value}</span>
                )}
              </div>
            ))}
          </div>

          <div className="px-4 pb-4 d-flex flex-wrap gap-2">
            {/* Owner/Customer can edit if PENDING */}
            {(appt.status === 'PENDING' || user?.role === 'ADMIN') && (
              <Link to={`/appointments/edit/${appt.id}`} className="btn-outline flex-fill text-center d-flex align-items-center justify-content-center text-decoration-none">Edit Appointment</Link>
            )}

            {/* Admin actions */}
            {user?.role === 'ADMIN' && appt.status === 'PENDING' && (
              <button onClick={() => handleStatusChange('CONFIRMED')} className="btn-primary flex-fill bg-forest-600 hover:bg-forest-700">
                Confirm ✓
              </button>
            )}
            {user?.role === 'ADMIN' && appt.status === 'CONFIRMED' && (
              <button onClick={() => handleStatusChange('COMPLETED')} className="btn-primary flex-fill bg-blue-600 hover:bg-blue-700">
                Complete ✓
              </button>
            )}

            {/* Cancel action (available for PENDING and CONFIRMED) */}
            {(appt.status === 'PENDING' || appt.status === 'CONFIRMED') && (
              <button onClick={() => handleStatusChange('CANCELLED')} className="btn-secondary text-red-600 hover-bg-red-50 hover-text-red-700 border border-red-200">
                Cancel
              </button>
            )}

            <button onClick={() => setShowDelete(true)} className="btn-danger px-4">🗑️</button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDelete}
        title="Delete Appointment?"
        message="Are you sure you want to delete this appointment? This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </DashboardLayout>
  );
};

export default AppointmentDetailsPage;
