import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SearchBar from '../../components/common/SearchBar';
import PageHeader from '../../components/common/PageHeader';
import { appointmentService } from '../../services/appointmentService';
import { formatDate, formatTime, getStatusBadge } from '../../utils/helpers';

const AppointmentsListPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');

  const fetchAppointments = async () => {
    try {
      const data = await appointmentService.getAll();
      // Sort by date desc
      setAppointments(data.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate)));
    } catch {
      toast.error('Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleDelete = async () => {
    try {
      await appointmentService.delete(deleteId);
      toast.success('Appointment cancelled successfully.');
      setAppointments(prev => prev.filter(a => a.id !== deleteId));
    } catch {
      toast.error('Failed to cancel appointment.');
    } finally {
      setDeleteId(null);
    }
  };

  const filtered = appointments.filter(a => {
    const matchSearch =
      a.serviceType?.toLowerCase().includes(search.toLowerCase()) ||
      a.petName?.toLowerCase().includes(search.toLowerCase()) ||
      a.status?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'ALL' || a.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusOptions = ['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

  return (
    <DashboardLayout>
      <PageHeader
        title="Appointments"
        subtitle={`${appointments.length} total appointment${appointments.length !== 1 ? 's' : ''}`}
        action={
          <Link to="/appointments/book" className="btn-primary d-flex align-items-center gap-2 text-decoration-none">
            <span>📅</span> Book Appointment
          </Link>
        }
      />

      {loading ? (
        <div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" text="Loading appointments..." /></div>
      ) : (
        <>
          {appointments.length > 0 && (
            <div className="d-flex flex-column flex-sm-row gap-3 mb-4">
              <div className="max-w-sm flex-grow-1 w-100">
                <SearchBar value={search} onChange={setSearch} placeholder="Search by service, pet..." />
              </div>
              <div className="d-flex gap-2 flex-wrap">
                {statusOptions.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterStatus(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs fw-medium transition-all border-0 ${
                      filterStatus === s
                        ? 'bg-forest-700 text-white'
                        : 'bg-white border border-forest-200 text-forest-600 hover-bg-forest-50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <EmptyState
              icon="📅"
              title={search ? 'No appointments match' : 'No appointments yet'}
              description={search ? 'Try a different search.' : 'Book your first appointment!'}
              actionLabel={!search ? 'Book Appointment' : undefined}
              actionTo="/appointments/book"
            />
          ) : (
            <div className="card overflow-hidden animate-fade-in">
              <div className="table-responsive">
                <table className="table mb-0 w-100">
                  <thead className="bg-forest-50 border-bottom border-forest-100">
                    <tr>
                      <th className="table-header">Pet</th>
                      <th className="table-header">Service</th>
                      <th className="table-header">Date & Time</th>
                      <th className="table-header d-none d-sm-table-cell">Notes</th>
                      <th className="table-header">Status</th>
                      <th className="table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(appt => (
                      <tr key={appt.id} className="hover-bg-forest-50-50 transition-colors">
                        <td className="table-cell">
                          <div className="d-flex align-items-center gap-2">
                            <span className="text-lg">🐾</span>
                            <span className="fw-medium text-forest-800">{appt.petName}</span>
                          </div>
                        </td>
                        <td className="table-cell fw-medium text-forest-700">{appt.serviceType}</td>
                        <td className="table-cell">
                          <div className="text-forest-700">{formatDate(appt.appointmentDate)}</div>
                          <div className="text-forest-400 text-xs">{formatTime(appt.appointmentTime)}</div>
                        </td>
                        <td className="table-cell d-none d-sm-table-cell text-forest-400 max-w-xs text-truncate italic">
                          {appt.notes || '—'}
                        </td>
                        <td className="table-cell">
                          <span className={getStatusBadge(appt.status)}>{appt.status}</span>
                        </td>
                        <td className="table-cell">
                          <div className="d-flex align-items-center gap-2">
                            <Link to={`/appointments/${appt.id}`} className="text-forest-600 hover:text-forest-800 text-xs fw-medium text-decoration-none hover-underline">View</Link>
                            <Link to={`/appointments/edit/${appt.id}`} className="text-forest-500 hover:text-forest-700 text-xs text-decoration-none hover-underline">Edit</Link>
                            <button onClick={() => setDeleteId(appt.id)} className="text-red-400 hover:text-red-600 text-xs hover-underline border-0 bg-transparent">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Cancel Appointment?"
        message="Are you sure you want to delete this appointment? This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        confirmLabel="Yes, Delete"
      />
    </DashboardLayout>
  );
};

export default AppointmentsListPage;
