import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PortalLayout from '../../components/Layout/PortalLayout';
import GestureCamera from '../../components/GestureCamera/GestureCamera';
import { getLogs } from '../../db/store';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import type { GestureEvent } from '../../hooks/useGestureControl';
import './ViewerLogs.css';

export default function ViewerLogs() {
  const { commands, gestures } = useData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const logs = getLogs().filter(l => l.user_id === currentUser?.user_id);

  const handleGesture = useCallback((evt: GestureEvent) => {
    // Three Fingers for back
    if (evt.type === 'GESTURE_ID' && evt.id === 'G003') {
      navigate('/viewer/dashboard');
    }
  }, [navigate]);

  return (
    <PortalLayout title="Viewer" subtitle="Logs" backPath="/viewer/dashboard" showLogout={false}>
      <div className="viewer-logs-layout">
        <div className="logs-content">
          <h2 style={{ marginBottom: 20, fontSize: 22, fontWeight: 700, color: '#1e293b' }}>Interaction Logs</h2>
          <div className="table-card">
            <table className="logs-table">
              <thead>
                <tr>
                  <th>Log ID</th>
                  <th>Command</th>
                  <th>Gesture</th>
                  <th>Status</th>
                  <th>Time</th>
                  <th>Metadata</th>
                </tr>
              </thead>
              <tbody>
                {logs.length === 0 ? (
                  <tr><td colSpan={6} className="empty-row">No logs found</td></tr>
                ) : logs.map(l => (
                  <tr key={l.interaction_id}>
                    <td>{l.interaction_id}</td>
                    <td>{commands.find(c => c.command_id === l.command_id)?.command_name || l.command_id}</td>
                    <td>
                      {gestures.find(g => g.gesture_id === l.gesture_id)?.gesture_symbol}{' '}
                      {gestures.find(g => g.gesture_id === l.gesture_id)?.gesture_name}
                    </td>
                    <td><span className={`status-badge ${l.status}`}>{l.status}</span></td>
                    <td>{new Date(l.executed_at).toLocaleString()}</td>
                    <td>{l.metadata}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <GestureCamera onGesture={handleGesture} />
      </div>
    </PortalLayout>
  );
}
