import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DashboardLayout from '../../layouts/DashboardLayout';
import PageHeader from '../../components/common/PageHeader';
import FormField from '../../components/common/FormField';
import { petService } from '../../services/petService';
import { GENDERS } from '../../utils/helpers';

const AddPetPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await petService.create({ ...data, age: parseInt(data.age) });
      toast.success(`${data.name} added successfully! 🐾`);
      navigate('/pets');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add pet.');
    }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Add New Pet" subtitle="Register a new pet to your profile" backTo="/pets" backLabel="Back to Pets" />

      <div className="max-w-2xl w-100">
        <div className="card p-4">
          <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-forest-100">
            <div className="w-12 h-12 bg-forest-50 rounded-2xl d-flex align-items-center justify-content-center text-3xl">🐾</div>
            <div>
              <h2 className="font-display text-xl text-forest-800 mb-0">Pet Information</h2>
              <p className="text-forest-500 text-sm mb-0">Fill in the details about your pet</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <FormField label="Pet Name" error={errors.name?.message} required>
                  <input
                    type="text"
                    className={`input-field ${errors.name ? 'input-error' : ''}`}
                    placeholder="e.g. Buddy"
                    {...register('name', { required: 'Pet name is required' })}
                  />
                </FormField>
              </div>

              <div className="col-12 col-sm-6">
                <FormField label="Breed" error={errors.breed?.message} required>
                  <input
                    type="text"
                    className={`input-field ${errors.breed ? 'input-error' : ''}`}
                    placeholder="e.g. Labrador Retriever"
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
                    placeholder="e.g. 3"
                    {...register('age', {
                      required: 'Age is required',
                      min: { value: 0, message: 'Age must be 0 or greater' },
                      max: { value: 30, message: 'Please enter a valid age' },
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
              <button type="button" onClick={() => navigate('/pets')} className="btn-secondary flex-fill">
                Cancel
              </button>
              <button type="submit" disabled={isSubmitting} className="btn-primary flex-fill">
                {isSubmitting ? (
                  <span className="d-flex align-items-center justify-content-center gap-2">
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    Adding...
                  </span>
                ) : 'Add Pet 🐾'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddPetPage;
