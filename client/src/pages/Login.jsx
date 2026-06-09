import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Login.css';

const Login = () => {
  const { login, isAuthenticated, isProfileComplete, error, setError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (isAuthenticated && isProfileComplete) return <Navigate to="/dashboard" />;
  if (isAuthenticated && !isProfileComplete) return <Navigate to="/profile-setup" />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await login(form.email, form.password);
      if (data.user.isProfileComplete) {
        navigate('/dashboard');
      } else {
        navigate('/profile-setup');
      }
    } catch {
      // error is set in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      {/* Reusing existing global Navbar exactly like the homepage */}
      <Navbar />

      <main className="login-page-container">
        {/* Left Panel: Login Form */}
        <section className="login-left-panel">
          <div className="login-form-wrapper">
            <div className="login-header-group">
              <h2 className="login-title animate-fade-up stagger-1">Welcome back</h2>
              <p className="login-subtitle animate-fade-up stagger-2">Please enter your details.</p>
            </div>

            {error && (
              <div className="login-error-banner" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-form-group animate-fade-up stagger-3">
                <label className="login-label" htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  className="login-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="login-form-group animate-fade-up stagger-4">
                <label className="login-label" htmlFor="login-password">Password</label>
                <div className="login-input-wrapper login-input-wrapper-password">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="login-input"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="login-actions animate-fade-up stagger-5">
                <label className="login-remember-me">
                  <input
                    type="checkbox"
                    className="login-checkbox"
                  />
                  <span className="login-checkbox-label">Remember me</span>
                </label>
              </div>

              <button
                id="login-submit"
                type="submit"
                className="login-submit-button animate-fade-up stagger-6"
                disabled={loading}
              >
                {loading ? (
                  <span className="login-button-loading">
                    <div className="login-spinner" />
                    Signing in...
                  </span>
                ) : 'Sign In'}
              </button>
            </form>

            <div className="login-footer animate-fade-up stagger-7">
              <p className="login-footer-text">
                Don't have an account?{' '}
                <Link to="/register" className="login-footer-link">Create one</Link>
              </p>
            </div>
          </div>
        </section>

        {/* Right Panel: Hero Content */}
        <section className="login-right-panel">
          <div className="login-hero-container">
            <div className="login-safety-tag animate-float">
              <span className="login-safety-tag-dot"></span>
              <span className="login-safety-tag-text">YOUR SAFETY, OUR PRIORITY</span>
            </div>
            <h2 className="login-hero-title animate-breathe">
              Navigate <span className="login-hero-title-accent">Safely,</span><br />Always.
            </h2>
            <p className="login-hero-text">
              Precision navigation powered by real-time intelligence. We analyze local crime trends, active street lighting, crowd density metrics, and hyper-local weather patterns to ensure your journey is never left to chance.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
