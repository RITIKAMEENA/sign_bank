import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PortalLayout from '../../components/Layout/PortalLayout';
import GestureCamera from '../../components/GestureCamera/GestureCamera';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import type { GestureEvent } from '../../hooks/useGestureControl';
import './OperatorDashboard.css';

export default function OperatorDashboard() {
  const { commands, mappings, gestures } = useData();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const dashCommands = commands.filter(c => c.page_id === 'P001' && c.command_name.toLowerCase() !== 'logout');

  const getMappedGesture = (commandId: string) => {
    const mapping = mappings.find(m => m.command_id === commandId && m.role_id === 'R001' && m.user_id === null);
    if (!mapping) return null;
    return gestures.find(g => g.gesture_id === mapping.gesture_id);
  };

  const handleCommandClick = (commandName: string) => {
    if (commandName === 'Check Balance') navigate('/operator/balance');
  };

  // Gesture → command: check if detected gesture_id matches any mapped command
  const handleGesture = useCallback((evt: GestureEvent) => {
    // Three Fingers for logout
    if (evt.type === 'GESTURE_ID' && evt.id === 'G003') {
      logout();
      navigate('/');
      return;
    }

    const gestureId = evt.type === 'GESTURE_ID' ? evt.id : null;
    if (!gestureId) return;

    for (const cmd of dashCommands) {
      const mapped = getMappedGesture(cmd.command_id);
      if (mapped?.gesture_id === gestureId) {
        handleCommandClick(cmd.command_name);
        return;
      }
    }
  }, [dashCommands, mappings, gestures, logout, navigate]);

  const cardAccents = ['#059669', '#7c3aed', '#2563eb', '#d97706'];
  const cardBgs = ['#f0fdf4', '#faf5ff', '#eff6ff', '#fffbeb'];

  return (
    <PortalLayout title="Operator" subtitle="Dashboard">
      <div className="operator-dashboard">
        <div className="commands-panel">
          <h2>Available Commands</h2>
          <div className="command-cards">
            {dashCommands.map((cmd, i) => {
              const gesture = getMappedGesture(cmd.command_id);
              return (
                <div
                  key={cmd.command_id}
                  className="command-card"
                  style={{ background: cardBgs[i % cardBgs.length], borderLeft: `4px solid ${cardAccents[i % cardAccents.length]}` }}
                  onClick={() => handleCommandClick(cmd.command_name)}
                >
                  <div className="cmd-dot" style={{ background: cardAccents[i % cardAccents.length] }} />
                  <div className="cmd-info">
                    <div className="cmd-name">{cmd.command_name}</div>
                    <div className="cmd-gesture">Gesture: <strong>{gesture?.gesture_name || '—'}</strong></div>
                  </div>
                  <div className="cmd-symbol">{gesture?.gesture_symbol || ''}</div>
                </div>
              );
            })}
          </div>
        </div>
        <GestureCamera onGesture={handleGesture} />
      </div>
    </PortalLayout>
  );
}
