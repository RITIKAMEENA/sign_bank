import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getGestures } from '../../db/store';
import type { ReactNode } from 'react';
import './PortalLayout.css';

interface Props {
  title: string;
  subtitle: string;
  showLogout?: boolean;
  backPath?: string;
  children: ReactNode;
}

export default function PortalLayout({
  title, subtitle,
  showLogout = true,
  backPath,
  children,
}: Props) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const gestures = getGestures();
  const threeFingers = gestures.find(g => g.gesture_id === 'G003'); // Three Fingers — Back
  const threeSym = threeFingers?.gesture_symbol ?? '🤌';

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="portal-layout">
      <header className="portal-header">
        <div className="portal-title-block">
          <h1 className="portal-title">{title}</h1>
          <span className="portal-subtitle">{subtitle}</span>
        </div>

        {backPath ? (
          <button className="portal-back-btn" onClick={() => navigate(backPath)}>
            ← Back
            <span className="back-gesture">{threeSym} Three Fingers</span>
          </button>
        ) : showLogout ? (
          <button className="portal-logout-btn" onClick={handleLogout}>
            Logout <span className="logout-gesture-hint">{threeSym} Three Fingers</span>
          </button>
        ) : null}
      </header>
      <main className="portal-main">{children}</main>
    </div>
  );
}
