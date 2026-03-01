import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuthError, loginUser, registerUser } from '../features/auth/authSlice.js';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (token) navigate('/');
  }, [token, navigate]);

  useEffect(() => () => dispatch(clearAuthError()), [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (isRegister && form.name.trim().length < 2) {
      setValidationError('Name should be at least 2 characters.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setValidationError('Please enter a valid email.');
      return;
    }

    if (form.password.length < 6) {
      setValidationError('Password should be at least 6 characters.');
      return;
    }

    if (isRegister) {
      dispatch(registerUser(form));
    } else {
      dispatch(loginUser({ email: form.email, password: form.password }));
    }
  };

  return (
    <section className="auth-card">
      <h1>{isRegister ? 'Create account' : 'Welcome back'}</h1>
      <form onSubmit={handleSubmit} className="stack">
        {isRegister && (
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
        />
        {(validationError || error) && <p className="error-msg">{validationError || error}</p>}
        <button className="btn" disabled={loading}>{loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}</button>
      </form>
      <p>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Login' : 'Register'}</Link>
      </p>
    </section>
  );
}
