import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import './Login.css';

const Login = () => {
  const { login, user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Xodim allaqachon tizimga kirgan bo'lsa — login formani qayta ko'rsatmaymiz.
  if (!authLoading && isAuthenticated && (user?.role === 'admin' || user?.role === 'seller')) {
    const redirectTo = location.state?.from?.pathname || '/admin';
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    // login() localStorage'ga saqlaydi, lekin bizga yangilangan `user`ni
    // shu yerda tekshirish uchun yana bir bor o'qib olamiz.
    const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
    if (savedUser?.role !== 'admin' && savedUser?.role !== 'seller') {
      setError('Bu panel faqat xodimlar uchun. Sizning hisobingiz mijoz sifatida ro\'yxatdan o\'tgan.');
      return;
    }

    const redirectTo = location.state?.from?.pathname || '/admin';
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="login-container">
      <div className="glass-panel login-box">
        <div className="logo-container">
          <h1 className="logo-text">LuxeWear</h1>
          <p className="subtitle">Admin Portal</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="login-error">{error}</div>}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@luxewear.uz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </div>
          <div className="input-group">
            <label>Parol</label>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko\'rsatish'}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" className="login-btn" disabled={submitting}>
            {submitting ? 'Kirilmoqda...' : 'Kirish'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
