import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { appointmentService } from '../../services/appointmentService';
import { petService } from '../../services/petService';
import { SERVICE_TYPES } from '../../utils/helpers';

const EditAppointmentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appt, petsData] = await Promise.all([
          appointmentService.getById(id),
          petService.getAll(),
        ]);
        setPets(petsData);
        reset({
          petId: appt.petId,
          serviceType: appt.serviceType,
          appointmentDate: appt.appointmentDate,
          appointmentTime: appt.appointmentTime,
          notes: appt.notes || '',
        });
      } catch {
        toast.error('Appointment not found.');
        navigate('/appointments');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await appointmentService.update(id, { ...data, petId: parseInt(data.petId) });
      toast.success('Appointment updated successfully! 📅');
      navigate(`/appointments/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update appointment.');
    }
  };

  if (loading) {
    return <DashboardLayout><div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" text="Loading..." /></div></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <PageHeader title="Edit Appointment" subtitle="Update appointment details" backTo={`/appointments/${id}`} backLabel="Back" />

      <div className="max-w-2xl w-100">
        <div className="card p-4">
          <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-forest-100">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl d-flex align-items-center justify-content-center text-3xl">✏️</div>
            <div>
              <h2 className="font-display text-xl text-forest-800 mb-0">Edit Appointment</h2>
              <p className="text-forest-500 text-sm mb-0">Modify the fields you want to change</p>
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

            <FormField label="Notes">
              <textarea
                rows={3}
                className="input-field resize-none"
                placeholder="Any notes..."
                {...register('notes')}
              />
            </FormField>

            <div className="d-flex gap-3 pt-2">
              <button type="button" onClick={() => navigate(`/appointments/${id}`)} className="btn-secondary flex-fill">Cancel</button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-fill">
                {isSubmitting ? (
                  <span className="d-flex align-items-center justify-content-center gap-2">
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Saving...
                  </span>
                ) : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditAppointmentPage;
