import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import FormField from '../../components/common/FormField';

const LoginPage = () => {
  const { login, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const { register, handleSubmit, formState: { errors } } = useForm();

  if (isAuthenticated) {
    navigate(from, { replace: true });
    return null;
  }

  const onSubmit = async (data) => {
    const result = await login(data);
    if (result.success) {
      toast.success(`Welcome back, ${result.data.fullName}! 🐾`);
      navigate(from, { replace: true });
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
          <p className="text-forest-300 text-sm mt-2 mb-0">Sign in to manage your pets</p>
        </div>

        <div className="card p-4 animate-slide-up">
          <h2 className="font-display text-2xl text-forest-800 mb-4 text-center">Welcome back</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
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
                placeholder="••••••••"
                {...register('password', { required: 'Password is required' })}
              />
            </FormField>

            <button type="submit" disabled={loading} className="btn-primary w-100 mt-2">
              {loading ? (
                <span className="d-flex align-items-center justify-content-center gap-2">
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Signing in...
                </span>
              ) : 'Sign In 🐾'}
            </button>
          </form>

          <p className="text-center text-sm text-forest-500 mt-4 mb-0">
            Don't have an account?{' '}
            <Link to="/register" className="text-forest-700 fw-medium text-decoration-underline">Create one</Link>
          </p>
        </div>

        <p className="text-center text-forest-400 text-xs mt-4 mb-0">
          <Link to="/" className="hover-text-forest-200 transition-colors text-decoration-none">← Back to home</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
