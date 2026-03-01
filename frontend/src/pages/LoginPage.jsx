import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthForm from '../components/AuthForm.jsx';
import { clearAuthError, loginUser } from '../app/authSlice.js';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [navigate, user]);

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  return (
    <main className="centered-page">
      <AuthForm mode="login" loading={loading} onSubmit={(data) => dispatch(loginUser(data))} />
      {error && <p className="error-text">{error}</p>}
      <p>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </main>
  );
}
