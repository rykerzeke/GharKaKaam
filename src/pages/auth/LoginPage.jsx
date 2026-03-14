import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PersonRegular,
  LockClosedRegular,
  BuildingGovernmentRegular,
  PeopleRegular,
  PersonFeedbackRegular,
  ShieldKeyholeRegular,
} from '@fluentui/react-icons';
import useAuthStore from '../../store/authStore';
import useThemeStore from '../../store/themeStore';
import './LoginPage.css';

const ROLE_CARDS = [
  { role: 'minister', label: 'Minister', desc: 'Executive dashboard & approvals', icon: BuildingGovernmentRegular, gradient: 'linear-gradient(135deg, #7C3AED, #A855F7)' },
  { role: 'ps', label: 'PS Office', desc: 'Schedule, triage & office management', icon: ShieldKeyholeRegular, gradient: 'linear-gradient(135deg, #D97706, #F59E0B)' },
  { role: 'staff', label: 'Office Staff', desc: 'Task management & desk workflow', icon: PeopleRegular, gradient: 'linear-gradient(135deg, #2563EB, #3B82F6)' },
  { role: 'citizen', label: 'Citizen', desc: 'Submit & track grievances', icon: PersonFeedbackRegular, gradient: 'linear-gradient(135deg, #059669, #10B981)' },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!selectedRole) return;
    setIsLoggingIn(true);
    login(selectedRole);
    setTimeout(() => navigate('/dashboard'), 900);
  };

  const handleRoleClick = (role) => {
    setSelectedRole(role);
    // Pre-fill email based on role for demo
    const emails = {
      minister: 'minister@gov.in',
      ps: 'ps@gov.in',
      staff: 'priya.sharma@gov.in',
      citizen: 'amit.patel@email.com',
    };
    setEmail(emails[role] || '');
    setPassword('••••••••');
  };

  return (
    <div className="login-page">
      {/* Animated background */}
      <div className="login-page__bg">
        <div className="login-page__orb login-page__orb--1" />
        <div className="login-page__orb login-page__orb--2" />
        <div className="login-page__orb login-page__orb--3" />
      </div>

      <div className="login-page__container">
        {/* Left: Branding */}
        <div className="login-page__branding animate-fade-in-up">
          <div className="login-page__logo">🏛️</div>
          <h1 className="login-page__brand-title">Ghar Ghar</h1>
          <p className="login-page__brand-subtitle">Minister Office Portal</p>
          <p className="login-page__brand-desc">
            A unified platform connecting citizens, office staff, and ministers for efficient grievance resolution and governance.
          </p>
          <div className="login-page__features">
            <div className="login-page__feature">
              <span className="login-page__feature-dot" style={{ background: '#059669' }} />
              Real-time Grievance Tracking
            </div>
            <div className="login-page__feature">
              <span className="login-page__feature-dot" style={{ background: '#2563EB' }} />
              Automated SLA Monitoring
            </div>
            <div className="login-page__feature">
              <span className="login-page__feature-dot" style={{ background: '#7C3AED' }} />
              Executive Decision Dashboard
            </div>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="login-page__form-panel glass-panel animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="login-page__form-header">
            <h2>Sign In</h2>
            <p>Select your role to continue</p>
          </div>

          {/* Role Selection */}
          <div className="login-page__roles">
            {ROLE_CARDS.map((rc) => (
              <button
                key={rc.role}
                className={`login-page__role-card ${selectedRole === rc.role ? 'login-page__role-card--selected' : ''}`}
                onClick={() => handleRoleClick(rc.role)}
              >
                <div className="login-page__role-icon" style={{ background: rc.gradient }}>
                  <rc.icon />
                </div>
                <div className="login-page__role-info">
                  <span className="login-page__role-name">{rc.label}</span>
                  <span className="login-page__role-desc">{rc.desc}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form className="login-page__form" onSubmit={handleLogin}>
            <div className="login-page__field">
              <label htmlFor="email">Email</label>
              <div className="login-page__input-wrap">
                <PersonRegular className="login-page__input-icon" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="login-page__field">
              <label htmlFor="password">Password</label>
              <div className="login-page__input-wrap">
                <LockClosedRegular className="login-page__input-icon" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              className={`login-page__submit ${isLoggingIn ? 'login-page__submit--loading' : ''}`}
              disabled={!selectedRole || isLoggingIn}
            >
              {isLoggingIn ? (
                <span className="login-page__spinner" />
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="login-page__demo-note">
            🔐 Demo mode — Select a role above and click Sign In
          </p>
        </div>
      </div>

      {/* Theme toggle */}
      <button className="login-page__theme-btn" onClick={toggleTheme} title="Toggle theme">
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </div>
  );
}
