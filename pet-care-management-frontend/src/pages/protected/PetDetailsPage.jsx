import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageHeader from '../../components/common/PageHeader';
import FormField from '../../components/common/FormField';
import Modal from '../../components/common/Modal';
import { petService } from '../../services/petService';
import { appointmentService } from '../../services/appointmentService';
import { medicalRecordService } from '../../services/medicalRecordService';
import { getPetEmoji, formatDate, formatTime, getStatusBadge } from '../../utils/helpers';

const PetDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);

  // Medical Record modal states
  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [showDeleteRecord, setShowDeleteRecord] = useState(null);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [petData, apptData, recordsData] = await Promise.all([
          petService.getById(id),
          appointmentService.getAll(),
          medicalRecordService.getByPetId(id),
        ]);
        setPet(petData);
        setAppointments(apptData.filter(a => a.petId === parseInt(id)));
        setMedicalRecords(recordsData);
      } catch {
        toast.error('Pet not found.');
        navigate('/pets');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleDelete = async () => {
    try {
      await petService.delete(id);
      toast.success('Pet removed successfully.');
      navigate('/pets');
    } catch {
      toast.error('Failed to delete pet.');
      setShowDelete(false);
    }
  };

  const openCreateModal = () => {
    setEditingRecord(null);
    reset({
      recordDate: new Date().toISOString().split('T')[0],
      vaccinationHistory: '',
      diagnoses: '',
      prescriptions: '',
    });
    setRecordModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    reset({
      recordDate: record.recordDate,
      vaccinationHistory: record.vaccinationHistory || '',
      diagnoses: record.diagnoses || '',
      prescriptions: record.prescriptions || '',
    });
    setRecordModalOpen(true);
  };

  const onSubmitRecord = async (data) => {
    try {
      if (editingRecord) {
        const updated = await medicalRecordService.update(editingRecord.id, data);
        setMedicalRecords(prev => prev.map(r => r.id === updated.id ? updated : r));
        toast.success('Medical record updated successfully! 🩺');
      } else {
        const created = await medicalRecordService.create(id, data);
        setMedicalRecords(prev => [created, ...prev]);
        toast.success('Medical record added successfully! 🩺');
      }
      setRecordModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save medical record.');
    }
  };

  const handleDeleteRecord = async () => {
    if (!showDeleteRecord) return;
    try {
      await medicalRecordService.delete(showDeleteRecord);
      setMedicalRecords(prev => prev.filter(r => r.id !== showDeleteRecord));
      toast.success('Medical record deleted successfully.');
      setShowDeleteRecord(null);
    } catch {
      toast.error('Failed to delete medical record.');
      setShowDeleteRecord(null);
    }
  };

  if (loading) {
    return <DashboardLayout><div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" /></div></DashboardLayout>;
  }

  if (!pet) return null;

  return (
    <DashboardLayout>
      <PageHeader title={pet.name} subtitle="Pet profile" backTo="/pets" backLabel="Back to Pets" />

      <div className="row g-4">
        {/* Pet card */}
        <div className="col-12 col-lg-4">
          <div className="card overflow-hidden">
            <div className="bg-gradient-hero p-5 d-flex align-items-center justify-content-center">
              <span className="text-7xl">{getPetEmoji(pet.breed)}</span>
            </div>
            <div className="p-4">
              <h2 className="font-display text-2xl text-forest-800 mb-1">{pet.name}</h2>
              <p className="text-forest-500 text-sm mb-4">{pet.breed}</p>

              <div className="d-flex flex-column gap-1">
                {[
                  { label: 'Age', value: `${pet.age} year${pet.age !== 1 ? 's' : ''}`, icon: '🎂' },
                  { label: 'Gender', value: pet.gender, icon: '⚥' },
                  { label: 'Owner', value: pet.ownerName, icon: '👤' },
                ].map(item => (
                  <div key={item.label} className="d-flex align-items-center gap-3 py-2 border-bottom border-forest-50 last:border-0">
                    <span className="text-base">{item.icon}</span>
                    <span className="text-forest-500 text-sm flex-grow-1">{item.label}</span>
                    <span className="text-forest-800 text-sm fw-medium">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="d-flex gap-2 mt-4">
                <Link to={`/pets/edit/${pet.id}`} className="btn-outline flex-fill text-sm text-center text-decoration-none">Edit</Link>
                <button onClick={() => setShowDelete(true)} className="btn-danger text-sm px-3">🗑️</button>
              </div>
            </div>
          </div>
        </div>

        {/* Appointments and Medical Records Column */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-4">
          {/* Appointments */}
          <div className="card p-4">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h3 className="font-display text-lg text-forest-800 mb-0">Appointments for {pet.name}</h3>
              <Link to="/appointments/book" className="btn-primary text-xs py-2 px-3 text-decoration-none">+ Book</Link>
            </div>

            {appointments.length === 0 ? (
              <div className="text-center py-5">
                <div className="text-4xl mb-2">📅</div>
                <p className="text-forest-500 text-sm mb-3">No appointments for this pet</p>
                <Link to="/appointments/book" className="btn-primary text-xs py-2 px-4 text-decoration-none">Book an appointment</Link>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                {appointments.map(appt => (
                  <Link key={appt.id} to={`/appointments/${appt.id}`}
                    className="d-flex align-items-center gap-4 p-3 rounded-xl border border-forest-100 hover-bg-forest-50 hover:border-forest-200 transition-all group text-decoration-none">
                    <div className="w-10 h-10 bg-forest-100 rounded-xl d-flex align-items-center justify-center text-xl">🗓️</div>
                    <div className="flex-grow-1 min-w-0">
                      <p className="fw-medium text-forest-800 text-sm mb-0">{appt.serviceType}</p>
                      <p className="text-forest-400 text-xs mb-0">{formatDate(appt.appointmentDate)} · {formatTime(appt.appointmentTime)}</p>
                      {appt.notes && <p className="text-forest-400 text-xs italic text-truncate mb-0 mt-1">"{appt.notes}"</p>}
                    </div>
                    <span className={getStatusBadge(appt.status)}>{appt.status}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Medical Records */}
          <div className="card p-4">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h3 className="font-display text-lg text-forest-800 mb-0">Medical Records for {pet.name}</h3>
              <button onClick={openCreateModal} className="btn-primary text-xs py-2 px-3">+ Add Record</button>
            </div>

            {medicalRecords.length === 0 ? (
              <div className="text-center py-5 animate-fade-in">
                <div className="text-4xl mb-2">🩺</div>
                <p className="text-forest-500 text-sm mb-3">No medical records for this pet</p>
                <button onClick={openCreateModal} className="btn-primary text-xs py-2 px-4">Add first record</button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {medicalRecords.map(record => (
                  <div key={record.id} className="p-4 rounded-xl border border-forest-100 bg-white hover:border-forest-200 hover:shadow-card transition-all position-relative group">
                    <div className="d-flex flex-col flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3 pb-2 border-bottom border-forest-50">
                      <div className="d-flex align-items-center gap-2">
                        <span className="w-8 h-8 bg-forest-50 rounded-lg d-flex align-items-center justify-center text-sm">📅</span>
                        <span className="fw-medium text-forest-800 text-sm">{formatDate(record.recordDate)}</span>
                      </div>
                      <div className="d-flex gap-3 group-hover-opacity-100 transition-opacity">
                        <button onClick={() => openEditModal(record)} className="text-forest-600 hover:text-forest-800 text-xs d-flex align-items-center gap-1 fw-medium transition-colors border-0 bg-transparent">
                          ✏️ Edit
                        </button>
                        <button onClick={() => setShowDeleteRecord(record.id)} className="text-red-500 hover:text-red-700 text-xs d-flex align-items-center gap-1 fw-medium transition-colors border-0 bg-transparent">
                          🗑️ Delete
                        </button>
                      </div>
                    </div>

                    <div className="row g-3 row-cols-1 row-cols-md-3">
                      {record.diagnoses && (
                        <div className="col">
                          <div className="h-100 bg-forest-50-30 p-3 rounded-lg border border-forest-50-50 d-flex flex-column gap-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-forest-500 d-flex align-items-center gap-1">🩺 Diagnosis</span>
                            <p className="text-forest-700 text-sm font-body mb-0">{record.diagnoses}</p>
                          </div>
                        </div>
                      )}
                      {record.prescriptions && (
                        <div className="col">
                          <div className="h-100 bg-forest-50-30 p-3 rounded-lg border border-forest-50-50 d-flex flex-column gap-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-forest-500 d-flex align-items-center gap-1">💊 Prescription</span>
                            <p className="text-forest-700 text-sm font-body mb-0">{record.prescriptions}</p>
                          </div>
                        </div>
                      )}
                      {record.vaccinationHistory && (
                        <div className="col">
                          <div className="h-100 bg-forest-50-30 p-3 rounded-lg border border-forest-50-50 d-flex flex-column gap-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-forest-500 d-flex align-items-center gap-1">💉 Vaccination</span>
                            <p className="text-forest-700 text-sm font-body mb-0">{record.vaccinationHistory}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDelete}
        title="Delete Pet?"
        message={`Are you sure you want to remove ${pet.name}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />

      <ConfirmDialog
        isOpen={showDeleteRecord !== null}
        title="Delete Medical Record?"
        message="Are you sure you want to delete this medical record? This action cannot be undone."
        onConfirm={handleDeleteRecord}
        onCancel={() => setShowDeleteRecord(null)}
      />

      {/* Add / Edit Medical Record Modal */}
      <Modal
        isOpen={recordModalOpen}
        onClose={() => setRecordModalOpen(false)}
        title={editingRecord ? 'Edit Medical Record' : 'Add Medical Record'}
        size="md"
      >
        <form onSubmit={handleSubmit(onSubmitRecord)} className="d-flex flex-column gap-3">
          <FormField label="Record Date" error={errors.recordDate?.message} required>
            <input
              type="date"
              className={`input-field ${errors.recordDate ? 'input-error' : ''}`}
              {...register('recordDate', { required: 'Record date is required' })}
            />
          </FormField>

          <FormField label="Diagnoses" error={errors.diagnoses?.message}>
            <textarea
              className={`input-field ${errors.diagnoses ? 'input-error' : ''}`}
              rows="2"
              placeholder="e.g. Ear infection, skin allergy"
              {...register('diagnoses', { maxLength: { value: 500, message: 'Must be 500 characters or less' } })}
            />
          </FormField>

          <FormField label="Prescriptions" error={errors.prescriptions?.message}>
            <textarea
              className={`input-field ${errors.prescriptions ? 'input-error' : ''}`}
              rows="2"
              placeholder="e.g. Amoxicillin 100mg twice daily"
              {...register('prescriptions', { maxLength: { value: 500, message: 'Must be 500 characters or less' } })}
            />
          </FormField>

          <FormField label="Vaccination History" error={errors.vaccinationHistory?.message}>
            <textarea
              className={`input-field ${errors.vaccinationHistory ? 'input-error' : ''}`}
              rows="2"
              placeholder="e.g. DHPP vaccine booster"
              {...register('vaccinationHistory', { maxLength: { value: 500, message: 'Must be 500 characters or less' } })}
            />
          </FormField>

          <div className="d-flex gap-3 pt-2">
            <button type="button" onClick={() => setRecordModalOpen(false)} className="btn-secondary flex-fill">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn-primary flex-fill">
              {isSubmitting ? (
                <span className="d-flex align-items-center justify-content-center gap-2">
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Saving...
                </span>
              ) : 'Save Record'}
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default PetDetailsPage;
