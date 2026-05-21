import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Notice from '../components/Notice';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import { useNotice } from '../hooks/useNotice';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { notice, setNotice } = useNotice();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form);
      navigate('/dashboard');
    } catch (error) {
      setNotice(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">JWT Login</p>
        <h1>Welcome back</h1>
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
        <button className="primary" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <Notice message={notice} />
        <p>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
