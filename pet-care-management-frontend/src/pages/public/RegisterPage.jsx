import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import FormField from '../../components/common/FormField';

const RegisterPage = () => {
  const { register: registerUser, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  const onSubmit = async (data) => {
    const { confirmPassword, ...userData } = data;
    const result = await registerUser(userData);
    if (result.success) {
      toast.success(`Account created! Welcome to PawCare, ${result.data.fullName}! 🐾`);
      navigate('/dashboard', { replace: true });
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-vh-100 bg-gradient-hero d-flex align-items-center justify-content-center p-3 position-relative">
      <div className="position-absolute top-0 bottom-0 start-0 end-0 bg-texture opacity-20" />

      <div className="position-relative w-100 max-w-md">
        {/* Logo */}
        <div className="text-center mb-4">
          <Link to="/" className="d-inline-flex flex-column align-items-center gap-2 text-decoration-none">
            <div className="w-14 h-14 bg-forest-600 rounded-2xl d-flex align-items-center justify-center text-3xl shadow-warm-lg">🐾</div>
            <span className="font-display text-2xl text-cream-100">PawCare</span>
          </Link>
          <p className="text-forest-300 text-sm mt-2 mb-0">Create your free account</p>
        </div>

        <div className="card p-4 animate-slide-up">
          <h2 className="font-display text-2xl text-forest-800 mb-4 text-center">Join PawCare</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
            <FormField label="Full Name" error={errors.fullName?.message} required>
              <input
                type="text"
                className={`input-field ${errors.fullName ? 'input-error' : ''}`}
                placeholder="John Doe"
                {...register('fullName', {
                  required: 'Full name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                })}
              />
            </FormField>

            <FormField label="Email" error={errors.email?.message} required>
              <input
                type="email"
                className={`input-field ${errors.email ? 'input-error' : ''}`}
                placeholder="john@example.com"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                })}
              />
            </FormField>

            <FormField label="Password" error={errors.password?.message} required>
              <input
                type="password"
                className={`input-field ${errors.password ? 'input-error' : ''}`}
                placeholder="Min. 8 characters"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                })}
              />
            </FormField>

            <FormField label="Confirm Password" error={errors.confirmPassword?.message} required>
              <input
                type="password"
                className={`input-field ${errors.confirmPassword ? 'input-error' : ''}`}
                placeholder="Confirm your password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (val) => val === watch('password') || 'Passwords do not match',
                })}
              />
            </FormField>

            <button type="submit" disabled={loading} className="btn-primary w-100 mt-2">
              {loading ? (
                <span className="d-flex align-items-center justify-content-center gap-2">
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Creating account...
                </span>
              ) : 'Create Account 🐾'}
            </button>
          </form>

          <p className="text-center text-sm text-forest-500 mt-4 mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-forest-700 fw-medium text-decoration-underline">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-forest-400 text-xs mt-4 mb-0">
          <Link to="/" className="hover-text-forest-200 transition-colors text-decoration-none">← Back to home</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
