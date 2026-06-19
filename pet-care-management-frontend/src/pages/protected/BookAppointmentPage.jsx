import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { appointmentService } from '../../services/appointmentService';
import { petService } from '../../services/petService';
import { SERVICE_TYPES } from '../../utils/helpers';

const BookAppointmentPage = () => {
  const navigate = useNavigate();
  const [pets, setPets] = useState([]);
  const [loadingPets, setLoadingPets] = useState(true);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    petService.getAll()
      .then(setPets)
      .catch(() => toast.error('Failed to load pets.'))
      .finally(() => setLoadingPets(false));
  }, []);

  const onSubmit = async (data) => {
    try {
      await appointmentService.create({ ...data, petId: parseInt(data.petId) });
      toast.success('Appointment booked successfully! 📅');
      navigate('/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to book appointment.');
    }
  };

  if (loadingPets) {
    return <DashboardLayout><div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" text="Loading..." /></div></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <PageHeader title="Book Appointment" subtitle="Schedule a new appointment for your pet" backTo="/appointments" backLabel="Back to Appointments" />

      <div className="max-w-2xl w-100">
        {pets.length === 0 ? (
          <div className="card p-4 text-center">
            <div className="text-5xl mb-3">🐾</div>
            <h3 className="font-display text-lg text-forest-800 mb-2">No pets registered yet</h3>
            <p className="text-forest-500 text-sm mb-4">You need to add a pet before booking an appointment.</p>
            <button onClick={() => navigate('/pets/add')} className="btn-primary">Add a Pet First</button>
          </div>
        ) : (
          <div className="card p-4">
            <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-forest-100">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl d-flex align-items-center justify-content-center text-3xl">📅</div>
              <div>
                <h2 className="font-display text-xl text-forest-800 mb-0">Appointment Details</h2>
                <p className="text-forest-500 text-sm mb-0">Fill in the appointment information</p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
              <FormField label="Select Pet" error={errors.petId?.message} required>
                <select
                  className={`input-field ${errors.petId ? 'input-error' : ''}`}
                  {...register('petId', { required: 'Please select a pet' })}
                >
                  <option value="">Choose a pet...</option>
                  {pets.map(p => (
                    <option key={p.id} value={p.id}>{p.name} – {p.breed}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Service Type" error={errors.serviceType?.message} required>
                <select
                  className={`input-field ${errors.serviceType ? 'input-error' : ''}`}
                  {...register('serviceType', { required: 'Service type is required' })}
                >
                  <option value="">Choose a service...</option>
                  {SERVICE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </FormField>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <FormField label="Appointment Date" error={errors.appointmentDate?.message} required>
                    <input
                      type="date"
                      className={`input-field ${errors.appointmentDate ? 'input-error' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                      {...register('appointmentDate', { required: 'Date is required' })}
                    />
                  </FormField>
                </div>

                <div className="col-12 col-sm-6">
                  <FormField label="Appointment Time" error={errors.appointmentTime?.message} required>
                    <input
                      type="time"
                      className={`input-field ${errors.appointmentTime ? 'input-error' : ''}`}
                      {...register('appointmentTime', { required: 'Time is required' })}
                    />
                  </FormField>
                </div>
              </div>

              <FormField label="Notes" hint="Optional additional information for the vet">
                <textarea
                  rows={3}
                  className="input-field resize-none"
                  placeholder="Any special instructions or notes..."
                  {...register('notes')}
                />
              </FormField>

              <div className="d-flex gap-3 pt-2">
                <button type="button" onClick={() => navigate('/appointments')} className="btn-secondary flex-fill">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="btn-primary flex-fill">
                  {isSubmitting ? (
                    <span className="d-flex align-items-center justify-content-center gap-2">
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Booking...
                    </span>
                  ) : 'Book Appointment 📅'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BookAppointmentPage;
