import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Notice from '../components/Notice';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import { useNotice } from '../hooks/useNotice';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { notice, setNotice } = useNotice();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register(form);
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
        <p className="eyebrow">Create Account</p>
        <h1>Register</h1>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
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
          minLength="8"
          required
        />
        <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
          <option value="user">User</option>
          <option value="admin">Admin, first account only</option>
        </select>
        <button className="primary" disabled={loading}>
          {loading ? 'Creating...' : 'Register'}
        </button>
        <Notice message={notice} />
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
}
