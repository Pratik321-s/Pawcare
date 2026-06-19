import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { petService } from '../../services/petService';
import { GENDERS } from '../../utils/helpers';

const EditPetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const pet = await petService.getById(id);
        reset({ name: pet.name, breed: pet.breed, age: pet.age, gender: pet.gender });
      } catch {
        toast.error('Pet not found.');
        navigate('/pets');
      } finally {
        setLoading(false);
      }
    };
    fetchPet();
  }, [id]);

  const onSubmit = async (data) => {
    try {
      await petService.update(id, { ...data, age: parseInt(data.age) });
      toast.success('Pet updated successfully! 🐾');
      navigate(`/pets/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update pet.');
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="d-flex justify-content-center py-5"><LoadingSpinner size="lg" text="Loading pet..." /></div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader title="Edit Pet" subtitle="Update your pet's information" backTo={`/pets/${id}`} backLabel="Back to Pet" />

      <div className="max-w-2xl w-100">
        <div className="card p-4">
          <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-forest-100">
            <div className="w-12 h-12 bg-forest-50 rounded-2xl d-flex align-items-center justify-content-center text-3xl">✏️</div>
            <div>
              <h2 className="font-display text-xl text-forest-800 mb-0">Update Pet Details</h2>
              <p className="text-forest-500 text-sm mb-0">Modify the fields you want to change</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <FormField label="Pet Name" error={errors.name?.message} required>
                  <input
                    type="text"
                    className={`input-field ${errors.name ? 'input-error' : ''}`}
                    {...register('name', { required: 'Pet name is required' })}
                  />
                </FormField>
              </div>

              <div className="col-12 col-sm-6">
                <FormField label="Breed" error={errors.breed?.message} required>
                  <input
                    type="text"
                    className={`input-field ${errors.breed ? 'input-error' : ''}`}
                    {...register('breed', { required: 'Breed is required' })}
                  />
                </FormField>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <FormField label="Age (years)" error={errors.age?.message} required>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    className={`input-field ${errors.age ? 'input-error' : ''}`}
                    {...register('age', {
                      required: 'Age is required',
                      min: { value: 0, message: 'Age must be 0 or greater' },
                    })}
                  />
                </FormField>
              </div>

              <div className="col-12 col-sm-6">
                <FormField label="Gender" error={errors.gender?.message} required>
                  <select
                    className={`input-field ${errors.gender ? 'input-error' : ''}`}
                    {...register('gender', { required: 'Gender is required' })}
                  >
                    <option value="">Select gender</option>
                    {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </FormField>
              </div>
            </div>

            <div className="d-flex gap-3 pt-2">
              <button type="button" onClick={() => navigate(`/pets/${id}`)} className="btn-secondary flex-fill">Cancel</button>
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

export default EditPetPage;
