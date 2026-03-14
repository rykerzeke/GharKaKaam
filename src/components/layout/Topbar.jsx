import {
  WeatherSunnyRegular,
  WeatherMoonRegular,
  AlertRegular,
  SearchRegular,
  NavigationRegular,
} from '@fluentui/react-icons';
import useThemeStore from '../../store/themeStore';
import useSidebarStore from '../../store/sidebarStore';
import useAuthStore from '../../store/authStore';
import './Topbar.css';

export default function Topbar({ title }) {
  const { theme, toggleTheme } = useThemeStore();
  const { toggleMobile } = useSidebarStore();
  const { user } = useAuthStore();

  return (
    <header className="topbar glass-panel">
      <div className="topbar__left">
        <button className="topbar__mobile-toggle" onClick={toggleMobile}>
          <NavigationRegular />
        </button>
        <h1 className="topbar__title">{title || 'Dashboard'}</h1>
      </div>

      <div className="topbar__right">
        {/* Search */}
        <div className="topbar__search">
          <SearchRegular className="topbar__search-icon" />
          <input
            type="text"
            className="topbar__search-input"
            placeholder="Search..."
          />
        </div>

        {/* Notifications */}
        <button className="topbar__icon-btn" title="Notifications">
          <AlertRegular />
          <span className="topbar__badge">3</span>
        </button>

        {/* Theme Toggle */}
        <button
          className="topbar__icon-btn topbar__theme-toggle"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <WeatherMoonRegular /> : <WeatherSunnyRegular />}
        </button>

        {/* User avatar */}
        <div className="topbar__user-pill">
          <div className="topbar__user-avatar">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <span className="topbar__user-name">{user?.name?.split(' ')[0] || 'User'}</span>
        </div>
      </div>
    </header>
  );
}
