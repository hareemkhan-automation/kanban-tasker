import React, { useState } from 'react';
import { LogIn, UserPlus, Shield, User, AlertCircle } from 'lucide-react';
import { getUsers, saveUsers } from '../utils/storage';

export default function AuthScreen({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Default role for new register
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    const users = getUsers();

    if (isLogin) {
      // Login flow
      const foundUser = users.find(
        (u) => u.username.toLowerCase() === username.toLowerCase().trim() && u.password === password
      );

      if (!foundUser) {
        setError('Invalid username or password.');
        return;
      }

      onLoginSuccess(foundUser);
    } else {
      // Signup flow
      const userExists = users.some(
        (u) => u.username.toLowerCase() === username.toLowerCase().trim()
      );

      if (userExists) {
        setError('Username is already taken.');
        return;
      }

      const newUser = {
        username: username.trim(),
        password: password,
        role: role
      };

      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers);
      onLoginSuccess(newUser);
    }
  };

  const handleQuickLogin = (quickUser, quickPass) => {
    setUsername(quickUser);
    setPassword(quickPass);
    // Directly authenticate since these are preseeded
    const users = getUsers();
    const foundUser = users.find(
      (u) => u.username === quickUser && u.password === quickPass
    );
    if (foundUser) {
      onLoginSuccess(foundUser);
    }
  };

  return (
    <div style={styles.container} className="animate-fade-in">
      <div style={styles.card} className="glass-card">
        {/* App Title */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <Shield size={32} style={styles.logoIcon} />
          </div>
          <h1 style={styles.title}>KanbanTasker</h1>
          <p style={styles.subtitle}>Streamline your project workflow with style</p>
        </div>

        {/* Auth Tabs */}
        <div style={styles.tabContainer}>
          <button
            style={{
              ...styles.tab,
              ...(isLogin ? styles.activeTab : {}),
            }}
            onClick={() => {
              setIsLogin(true);
              setError('');
            }}
          >
            <LogIn size={16} style={{ marginRight: '6px' }} />
            Sign In
          </button>
          <button
            style={{
              ...styles.tab,
              ...(!isLogin ? styles.activeTab : {}),
            }}
            onClick={() => {
              setIsLogin(false);
              setError('');
            }}
          >
            <UserPlus size={16} style={{ marginRight: '6px' }} />
            Register
          </button>
        </div>

        {/* Error alert */}
        {error && (
          <div style={styles.errorAlert} className="animate-scale-in">
            <AlertCircle size={16} style={{ minWidth: '16px' }} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              className="glass"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              className="glass"
            />
          </div>

          {/* Role selection for signup */}
          {!isLogin && (
            <div style={styles.inputGroup} className="animate-fade-in">
              <label style={styles.label}>Account Role</label>
              <div style={styles.roleSelectWrapper}>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={styles.select}
                  className="glass"
                >
                  <option value="user">User (Status Drag-and-Drop Only)</option>
                  <option value="admin">Admin (Full Control)</option>
                </select>
              </div>
            </div>
          )}

          <button type="submit" style={styles.submitBtn}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Quick Seeding Buttons for Dev Testing */}
        <div style={styles.quickSeedContainer}>
          <p style={styles.quickSeedTitle}>Quick Sign In for Testing:</p>
          <div style={styles.quickSeedButtons}>
            <button
              onClick={() => handleQuickLogin('admin', 'admin123')}
              style={styles.quickBtn}
              className="glass"
            >
              <Shield size={12} style={{ marginRight: '4px', color: '#818cf8' }} />
              Admin Demo
            </button>
            <button
              onClick={() => handleQuickLogin('user', 'user123')}
              style={styles.quickBtn}
              className="glass"
            >
              <User size={12} style={{ marginRight: '4px', color: '#38bdf8' }} />
              User Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '24px',
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    padding: '40px 32px',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: '32px',
  },
  logoContainer: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, #8b5cf6 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.25)',
  },
  logoIcon: {
    color: '#ffffff',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
    marginBottom: '8px',
    background: 'linear-gradient(135deg, #ffffff 30%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '14px',
    color: 'hsl(var(--text-secondary))',
  },
  tabContainer: {
    display: 'flex',
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '4px',
    borderRadius: '10px',
    marginBottom: '24px',
  },
  tab: {
    flex: 1,
    padding: '10px 0',
    fontSize: '14px',
    fontWeight: '600',
    color: 'hsl(var(--text-secondary))',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    background: 'rgba(255, 255, 255, 0.08)',
    color: '#ffffff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
  },
  errorAlert: {
    background: 'var(--color-danger-bg)',
    border: '1px solid hsl(var(--color-danger) / 30%)',
    color: 'hsl(var(--color-danger))',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'hsl(var(--text-secondary))',
  },
  input: {
    padding: '12px 16px',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s ease',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
  },
  roleSelectWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 16px center',
    backgroundSize: '16px',
    paddingRight: '40px',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, #8b5cf6 100%)',
    color: '#ffffff',
    padding: '14px',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '15px',
    marginTop: '8px',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.2)',
  },
  quickSeedContainer: {
    marginTop: '32px',
    borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
    paddingTop: '20px',
    textAlign: 'center',
  },
  quickSeedTitle: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'hsl(var(--text-muted))',
    marginBottom: '10px',
  },
  quickSeedButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
  },
  quickBtn: {
    padding: '8px 12px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'hsl(var(--text-secondary))',
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
};
