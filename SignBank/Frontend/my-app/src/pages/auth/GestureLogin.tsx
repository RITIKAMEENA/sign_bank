import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUsers, getRoles, getGestures } from '../../db/store';
import GestureCamera from '../../components/GestureCamera/GestureCamera';
import type { GestureEvent } from '../../hooks/useGestureControl';
import './GestureLogin.css';

const RESERVED = { BACKSPACE: 'G007', SIGNIN: 'G006', FIST: 'G008' };
const DIGIT_GESTURES: [string, string, string][] = [
  ['1', '☝️',  'One Finger'],
  ['2', '✌️',  'Two Finger'],
  ['3', '🤌',  'Three Finger'],
  ['4', '🤘',  'Closed Mid Two'],
  ['5', '🖐️', 'Open Palm'],
];
const MIN_PWD_LENGTH = 3;
const REVEAL_MS = 1000;
const hashSequence = (seq: string[]) => seq.join('-');



export default function GestureLogin() {
  const [step, setStep] = useState<'username' | 'password'>('username');
  const [userId, setUserId] = useState<string[]>([]);
  const [foundUser, setFoundUser] = useState<any>(null);
  const [pwdEntries, setPwdEntries] = useState<{ id: string; masked: boolean }[]>([]);
  const [error, setError] = useState('');
  const [gestureHint, setGestureHint] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const maskTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const stepRef = useRef(step);
  useEffect(() => { stepRef.current = step; }, [step]);

  useEffect(() => () => { maskTimers.current.forEach(t => clearTimeout(t)); }, []);

  const allGestures = getGestures();
  const passwordGestures = allGestures.filter(
    g => g.gesture_id !== RESERVED.BACKSPACE && g.gesture_id !== RESERVED.SIGNIN && g.gesture_id !== RESERVED.FIST
  );
  const getGestureById = (id: string) => allGestures.find(g => g.gesture_id === id);
  const backspaceGesture = getGestureById(RESERVED.BACKSPACE);
  const signinGesture    = getGestureById(RESERVED.SIGNIN);
  const fistGesture      = getGestureById(RESERVED.FIST);

  // ── Username actions ──
  const addDigit = useCallback((digit: string) => {
    if (digit < '1' || digit > '5') return;
    setUserId(prev => prev.length < 4 ? [...prev, digit] : prev);
  }, []);

  const backspaceDigit = useCallback(() => setUserId(prev => prev.slice(0, -1)), []);

  const handleSignIn = useCallback(() => {
    setUserId(prev => {
      if (prev.length !== 4) { setError('Enter 4-digit User ID'); return prev; }
      const id = prev.join('');
      const user = getUsers().find(u => u.username === id && u.role_id !== 'R000');
      if (!user) { setError('User ID not found'); return prev; }
      if (user.password_hash === 'DEFAULT') { login(user); navigate('/set-password'); return prev; }
      setFoundUser(user);
      setStep('password');
      setError('');
      setPwdEntries([]);
      return prev;
    });
  }, [login, navigate]);

  // ── Password actions ──
  const addGesture = useCallback((gestureId: string) => {
    setError('');
    setPwdEntries(prev => {
      const idx = prev.length;
      const t = setTimeout(() => {
        setPwdEntries(p => p.map((e, i) => i === idx ? { ...e, masked: true } : e));
      }, REVEAL_MS);
      maskTimers.current.set(idx, t);
      return [...prev, { id: gestureId, masked: false }];
    });
  }, []);

  const backspacePwd = useCallback(() => {
    setPwdEntries(prev => {
      const last = prev.length - 1;
      if (last < 0) return prev;
      clearTimeout(maskTimers.current.get(last));
      maskTimers.current.delete(last);
      return prev.slice(0, -1);
    });
  }, []);

  const handlePasswordSubmit = useCallback(() => {
    setPwdEntries(prev => {
      if (prev.length < MIN_PWD_LENGTH) { setError(`Minimum ${MIN_PWD_LENGTH} gestures required`); return prev; }
      const entered = hashSequence(prev.map(e => e.id));
      setFoundUser((user: any) => {
        if (!user) return user;
        if (entered === user.password_hash) {
          login(user);
          const role = getRoles().find(r => r.role_id === user.role_id);
          if (role?.role_name === 'operator') navigate('/operator/dashboard');
          else navigate('/viewer/dashboard');
        } else {
          setError('Wrong gesture password. Try again.');
          maskTimers.current.forEach(t => clearTimeout(t));
          maskTimers.current.clear();
          setPwdEntries([]);
        }
        return user;
      });
      return prev;
    });
  }, [login, navigate]);

  const goBack = useCallback(() => {
    setStep('username'); setFoundUser(null); setError(''); setUserId([]);
    maskTimers.current.forEach(t => clearTimeout(t)); maskTimers.current.clear(); setPwdEntries([]);
  }, []);

  // ── Central gesture handler ──
  const handleGesture = useCallback((evt: GestureEvent) => {
    const currentStep = stepRef.current;

    if (evt.type === 'DIGIT') {
      setGestureHint(`Digit: ${evt.value}`);
      if (currentStep === 'username') addDigit(evt.value);
    }

    if (evt.type === 'GESTURE_ID') {
      setGestureHint(`Gesture: ${evt.id}`);
      if (currentStep === 'password') addGesture(evt.id);
    }

    if (evt.type === 'THUMB_UP') {
      setGestureHint('Thumbs Up → Submit');
      if (currentStep === 'username') handleSignIn();
      else handlePasswordSubmit();
    }

    if (evt.type === 'THUMB_DOWN') {
      setGestureHint('Thumbs Down → Backspace');
      if (currentStep === 'username') backspaceDigit();
      else backspacePwd();
    }

    if (evt.type === 'FIST') {
      setGestureHint('Fist → Back');
      if (currentStep === 'password') goBack();
    }
  }, [addDigit, addGesture, handleSignIn, handlePasswordSubmit, backspaceDigit, backspacePwd, goBack]);

  return (
    <div className="gesture-login-page">
      <div className="gesture-login-header">
        {step === 'password' && (
          <button className="back-gesture-btn" onClick={goBack}>
            ← Back <span className="back-gesture-hint">{fistGesture?.gesture_symbol} Fist</span>
          </button>
        )}
        <div className="brand-center">
          <div className="brand-name">SignBank Enterprise</div>
          <div className="brand-tagline">Gesture Driven Smart Interaction Platform</div>
        </div>
        <div />
      </div>

      <div className="gesture-login-body">
        <div className="gesture-login-card">
          {gestureHint && <div className="gesture-hint-bar">{gestureHint}</div>}

          {step === 'username' ? (
            <>
              <div className="card-badge">Login</div>
              <h2>Enter User ID</h2>
              <p className="hint">Show 1–5 fingers for digits · Thumbs Up to sign in · Thumbs Down to backspace</p>

              <div className="digit-boxes">
                {[0,1,2,3].map(i => (
                  <div key={i} className={`digit-box ${userId[i] ? 'filled' : ''}`}>{userId[i] || ''}</div>
                ))}
              </div>

              <div className="gesture-digit-map">
                {DIGIT_GESTURES.map(([d, sym, name]) => (
                  <button key={d} className="digit-gesture-btn" onClick={() => addDigit(d)}>
                    <span className="dg-sym">{sym}</span>
                    <span className="dg-label">{d} — {name}</span>
                  </button>
                ))}
                <button className="digit-gesture-btn action-btn-reserved" onClick={backspaceDigit}>
                  <span className="dg-sym">{backspaceGesture?.gesture_symbol}</span>
                  <span className="dg-label">Backspace — {backspaceGesture?.gesture_name}</span>
                </button>
              </div>

              {error && <p className="error-msg">{error}</p>}
              <button className="sign-in-gesture-btn" onClick={handleSignIn}>
                Sign In <span className="btn-gesture-hint">{signinGesture?.gesture_symbol} {signinGesture?.gesture_name}</span>
              </button>
              <p className="demo-hint">Demo: <strong>1111</strong> (operator) · <strong>2111</strong> (viewer)</p>
            </>
          ) : (
            <>
              <div className="card-badge">Password</div>
              <h2>Gesture Password</h2>
              <p className="welcome-text">Welcome, <strong>{foundUser?.username}</strong></p>
              <p className="hint">Show gestures for password · Thumbs Up to submit · Thumbs Down to backspace · Fist to go back</p>

              <div className="pwd-field">
                <div className="pwd-dots-row">
                  {pwdEntries.length === 0
                    ? <span className="pwd-placeholder">Show gestures...</span>
                    : pwdEntries.map((e, i) => (
                        <span key={i} className={`pwd-token ${e.masked ? 'masked' : 'revealed'}`}>
                          {e.masked ? '●' : getGestureById(e.id)?.gesture_symbol}
                        </span>
                      ))
                  }
                </div>
                <span className="pwd-count">{pwdEntries.length} gestures</span>
              </div>

              <div className="available-gestures">
                {passwordGestures.map(g => (
                  <button key={g.gesture_id} className="avail-gesture-btn" onClick={() => addGesture(g.gesture_id)} title={g.gesture_name}>
                    <span className="ag-sym">{g.gesture_symbol}</span>
                    <span className="ag-name">{g.gesture_name}</span>
                  </button>
                ))}
              </div>

              <div className="pwd-action-row">
                <button className="pwd-action-btn backspace" onClick={backspacePwd}>
                  {backspaceGesture?.gesture_symbol} Backspace — {backspaceGesture?.gesture_name}
                </button>
              </div>

              {error && <p className="error-msg">{error}</p>}
              <button className="sign-in-gesture-btn" onClick={handlePasswordSubmit} disabled={pwdEntries.length < MIN_PWD_LENGTH}>
                Submit <span className="btn-gesture-hint">{signinGesture?.gesture_symbol} {signinGesture?.gesture_name}</span>
              </button>
            </>
          )}
        </div>

        <GestureCamera onGesture={handleGesture} />
      </div>
    </div>
  );
}
