import { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import useThemeStore from '../../store/themeStore';
import useAuthStore from '../../store/authStore';
import '../pages.css';

function ToggleSwitch({ active, onToggle }) {
  return (
    <button className={`toggle-switch ${active ? 'toggle-switch--active' : ''}`} onClick={onToggle}>
      <span className="toggle-switch__thumb" />
    </button>
  );
}

export default function SettingsPage() {
  const { theme, toggleTheme } = useThemeStore();
  const { user } = useAuthStore();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [compactView, setCompactView] = useState(false);

  return (
    <AppLayout title="Settings">
      <div className="dashboard settings-page">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Settings ⚙️</h2>
          <p>Manage your preferences and application configuration.</p>
        </div>

        {/* Profile */}
        <div className="settings-group animate-fade-in-up" style={{ animationDelay: '80ms' }}>
          <h3 className="settings-group__title">Profile</h3>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Full Name</span>
              <span className="settings-row__desc">{user?.name || 'User'}</span>
            </div>
          </div>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Email</span>
              <span className="settings-row__desc">{user?.email || 'email@example.com'}</span>
            </div>
          </div>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Role</span>
              <span className="settings-row__desc" style={{ textTransform: 'capitalize' }}>{user?.role || 'citizen'}</span>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-group animate-fade-in-up" style={{ animationDelay: '140ms' }}>
          <h3 className="settings-group__title">Appearance</h3>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Dark Mode</span>
              <span className="settings-row__desc">Switch between light and dark theme</span>
            </div>
            <ToggleSwitch active={theme === 'dark'} onToggle={toggleTheme} />
          </div>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Compact View</span>
              <span className="settings-row__desc">Reduce spacing for denser information display</span>
            </div>
            <ToggleSwitch active={compactView} onToggle={() => setCompactView(!compactView)} />
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h3 className="settings-group__title">Notifications</h3>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Push Notifications</span>
              <span className="settings-row__desc">Receive in-app notifications for updates</span>
            </div>
            <ToggleSwitch active={notifications} onToggle={() => setNotifications(!notifications)} />
          </div>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">Email Alerts</span>
              <span className="settings-row__desc">Get email notifications for SLA breaches</span>
            </div>
            <ToggleSwitch active={emailAlerts} onToggle={() => setEmailAlerts(!emailAlerts)} />
          </div>
          <div className="settings-row">
            <div className="settings-row__info">
              <span className="settings-row__label">SMS Alerts</span>
              <span className="settings-row__desc">Receive SMS for high-priority updates</span>
            </div>
            <ToggleSwitch active={smsAlerts} onToggle={() => setSmsAlerts(!smsAlerts)} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
