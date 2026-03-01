import { useState } from 'react';

export default function AuthForm({ mode, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (mode === 'register' && formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="card auth-form">
      <h1>{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
      {mode === 'register' && (
        <label>
          Name
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </label>
      )}
      <label>
        Email
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
      </label>
      <label>
        Password
        <input type="password" name="password" value={formData.password} onChange={handleChange} />
      </label>
      {error && <p className="error-text">{error}</p>}
      <button type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Submit'}</button>
    </form>
  );
}
