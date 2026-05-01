import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUsers } from '../../db/store';
import './AdminLogin.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password_hash === password && u.role_id === 'R000');
    if (user) {
      login(user);
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-header">
        <button className="back-link" onClick={() => navigate('/')}>← Back</button>
        <div className="brand-center">
          <div className="brand-name">SignBank Enterprise</div>
          <div className="brand-tagline">Gesture Driven Smart Interaction Platform</div>
        </div>
        <div />
      </div>

      <div className="admin-login-content">
        <div className="admin-login-card">
          <h2>Admin Login</h2>
          <p className="login-hint">Enter your credentials to continue</p>
          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Show your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="error-msg">{error}</p>}
            <button type="submit" className="sign-in-btn">Sign In</button>
          </form>
          <p className="demo-hint">Demo: username <strong>admin</strong> / password <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  );
}
