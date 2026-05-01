import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getGestures, updateUser, getRoles } from '../../db/store';
import GestureCamera from '../../components/GestureCamera/GestureCamera';
import type { GestureEvent } from '../../hooks/useGestureControl';
import './SetPassword.css';

const MIN_PWD_LENGTH = 3;
const REVEAL_MS = 1000;
const hashSequence = (seq: string[]) => seq.join('-');
const RESERVED = { BACKSPACE: 'G007', SIGNIN: 'G006', FIST: 'G008' };
type Entry = { id: string; masked: boolean };

export default function SetPassword() {
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();
  const allGestures = getGestures();
  const passwordGestures = allGestures.filter(
    g => g.gesture_id !== RESERVED.BACKSPACE && g.gesture_id !== RESERVED.SIGNIN && g.gesture_id !== RESERVED.FIST
  );
  const backspaceGesture = allGestures.find(g => g.gesture_id === RESERVED.BACKSPACE);
  const signinGesture    = allGestures.find(g => g.gesture_id === RESERVED.SIGNIN);

  const [newEntries, setNewEntries] = useState<Entry[]>([]);
  const [confirmEntries, setConfirmEntries] = useState<Entry[]>([]);
  const [activeField, setActiveField] = useState<'new' | 'confirm'>('new');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [gestureHint, setGestureHint] = useState('');

  const newTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const confirmTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const activeFieldRef = useRef(activeField);
  useEffect(() => { activeFieldRef.current = activeField; }, [activeField]);

  useEffect(() => () => {
    newTimers.current.forEach(t => clearTimeout(t));
    confirmTimers.current.forEach(t => clearTimeout(t));
  }, []);

  const getGestureById = (id: string) => allGestures.find(g => g.gesture_id === id);

  const addGesture = useCallback((gestureId: string) => {
    setError('');
    const field = activeFieldRef.current;
    if (field === 'new') {
      setNewEntries(prev => {
        const idx = prev.length;
        const t = setTimeout(() => setNewEntries(p => p.map((e, i) => i === idx ? { ...e, masked: true } : e)), REVEAL_MS);
        newTimers.current.set(idx, t);
        return [...prev, { id: gestureId, masked: false }];
      });
    } else {
      setConfirmEntries(prev => {
        const idx = prev.length;
        const t = setTimeout(() => setConfirmEntries(p => p.map((e, i) => i === idx ? { ...e, masked: true } : e)), REVEAL_MS);
        confirmTimers.current.set(idx, t);
        return [...prev, { id: gestureId, masked: false }];
      });
    }
  }, []);

  const backspace = useCallback(() => {
    const field = activeFieldRef.current;
    if (field === 'new') {
      setNewEntries(prev => {
        const last = prev.length - 1; if (last < 0) return prev;
        clearTimeout(newTimers.current.get(last)); newTimers.current.delete(last);
        return prev.slice(0, -1);
      });
    } else {
      setConfirmEntries(prev => {
        const last = prev.length - 1; if (last < 0) return prev;
        clearTimeout(confirmTimers.current.get(last)); confirmTimers.current.delete(last);
        return prev.slice(0, -1);
      });
    }
  }, []);

  const switchField = useCallback(() => {
    setActiveField(f => f === 'new' ? 'confirm' : 'new');
  }, []);

  const handleSubmit = useCallback(() => {
    setNewEntries(newE => {
      setConfirmEntries(confE => {
        if (newE.length < MIN_PWD_LENGTH) { setError(`Minimum ${MIN_PWD_LENGTH} gestures required`); return confE; }
        if (confE.length === 0) { setError('Please confirm your password'); return confE; }
        if (hashSequence(newE.map(e => e.id)) !== hashSequence(confE.map(e => e.id))) {
          setError('Passwords do not match');
          confirmTimers.current.forEach(t => clearTimeout(t)); confirmTimers.current.clear();
          return [];
        }
        const newHash = hashSequence(newE.map(e => e.id));
        updateUser(currentUser!.user_id, { password_hash: newHash, gesture_hash: newE[0].id });
        login({ ...currentUser!, password_hash: newHash, gesture_hash: newE[0].id });
        setSuccess(true);
        setTimeout(() => {
          const role = getRoles().find(r => r.role_id === currentUser!.role_id);
          if (role?.role_name === 'operator') navigate('/operator/dashboard');
          else navigate('/viewer/dashboard');
        }, 1500);
        return confE;
      });
      return newE;
    });
  }, [currentUser, login, navigate]);

  const handleGesture = useCallback((evt: GestureEvent) => {
    if (evt.type === 'GESTURE_ID') {
      setGestureHint(`Gesture: ${evt.id}`);
      addGesture(evt.id);
    }
    if (evt.type === 'THUMB_DOWN') { setGestureHint('Backspace'); backspace(); }
    if (evt.type === 'THUMB_UP')   { setGestureHint('Submit'); handleSubmit(); }
    if (evt.type === 'ROCK')       { setGestureHint('Switch field'); switchField(); }
  }, [addGesture, backspace, handleSubmit, switchField]);

  const renderField = (entries: Entry[], field: 'new' | 'confirm', label: string) => (
    <div className="pwd-field-group">
      <label className={activeField === field ? 'active-label' : ''} onClick={() => setActiveField(field)}>
        {label}
        {activeField === field && <span className="editing-tag">● editing</span>}
        <span className="field-count">{entries.length} gestures</span>
      </label>
      <div className={`pwd-field ${activeField === field ? 'active' : ''}`} onClick={() => setActiveField(field)}>
        <div className="pwd-dots-row">
          {entries.length === 0
            ? <span className="pwd-placeholder">{field === 'new' ? 'Show gestures...' : 'Repeat sequence...'}</span>
            : entries.map((e, i) => (
                <span key={i} className={`pwd-token ${e.masked ? 'masked' : 'revealed'}`}>
                  {e.masked ? '●' : getGestureById(e.id)?.gesture_symbol}
                </span>
              ))
          }
        </div>
      </div>
    </div>
  );

  return (
    <div className="set-password-page">
      <div className="set-pwd-header">
        <div className="brand-name">SignBank Enterprise</div>
        <div className="brand-tagline">Set Your Gesture Password</div>
      </div>
      <div className="set-pwd-body">
        <div className="set-pwd-card">
          <div className="card-badge first-login">First Login</div>
          <h2>Set New Password</h2>
          <p className="hint">
            Welcome <strong>{currentUser?.username}</strong>. Min {MIN_PWD_LENGTH} gestures.
            Rock gesture switches between fields.
          </p>
          {success ? (
            <div className="success-msg">Password set! Redirecting...</div>
          ) : (
            <>
              {gestureHint && <div className="gesture-hint-bar">{gestureHint}</div>}
              {renderField(newEntries, 'new', 'New Password')}
              {renderField(confirmEntries, 'confirm', 'Confirm Password')}
              <div className="available-gestures">
                {passwordGestures.map(g => (
                  <button key={g.gesture_id} className="avail-gesture-btn" onClick={() => addGesture(g.gesture_id)} title={g.gesture_name}>
                    <span className="ag-sym">{g.gesture_symbol}</span>
                    <span className="ag-name">{g.gesture_name}</span>
                  </button>
                ))}
              </div>
              <div className="pwd-action-row">
                <button className="pwd-action-btn backspace" onClick={backspace}>
                  {backspaceGesture?.gesture_symbol} Backspace — {backspaceGesture?.gesture_name}
                </button>
              </div>
              {error && <p className="error-msg">{error}</p>}
              <button className="sign-in-gesture-btn" onClick={handleSubmit} disabled={newEntries.length < MIN_PWD_LENGTH}>
                Set Password <span className="btn-gesture-hint">{signinGesture?.gesture_symbol} {signinGesture?.gesture_name}</span>
              </button>
              <p className="demo-hint">Stored as: <code>{hashSequence(newEntries.map(e => e.id)) || '—'}</code></p>
            </>
          )}
        </div>
        <GestureCamera onGesture={handleGesture} />
      </div>
    </div>
  );
}
