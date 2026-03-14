import { NavLink, useNavigate } from 'react-router-dom';
import {
  HomeRegular, HomeFilled,
  DocumentTextRegular, DocumentTextFilled,
  TaskListSquareLtrRegular, TaskListSquareLtrFilled,
  CalendarRegular, CalendarFilled,
  ChartMultipleRegular, ChartMultipleFilled,
  PeopleRegular, PeopleFilled,
  ShieldKeyholeRegular, ShieldKeyholeFilled,
  SettingsRegular, SettingsFilled,
  SignOutRegular,
  NavigationRegular,
  BuildingRegular, BuildingFilled,
  PersonRegular, PersonFilled,
  LinkMultipleRegular, LinkMultipleFilled,
  NotepadRegular, NotepadPersonRegular,
} from '@fluentui/react-icons';
import useAuthStore from '../../store/authStore';
import useSidebarStore from '../../store/sidebarStore';
import './Sidebar.css';

const ROLE_NAV = {
  citizen: [
    { path: '/dashboard', label: 'Dashboard', icon: HomeRegular, iconActive: HomeFilled },
    { path: '/grievances', label: 'My Grievances', icon: DocumentTextRegular, iconActive: DocumentTextFilled },
    { path: '/grievances/new', label: 'New Grievance', icon: TaskListSquareLtrRegular, iconActive: TaskListSquareLtrFilled },
    { path: '/tracking', label: 'Track Status', icon: ChartMultipleRegular, iconActive: ChartMultipleFilled },
  ],
  staff: [
    { path: '/dashboard', label: 'Dashboard', icon: HomeRegular, iconActive: HomeFilled },
    { path: '/tasks', label: 'Task Queue', icon: TaskListSquareLtrRegular, iconActive: TaskListSquareLtrFilled },
    { path: '/grievances', label: 'All Grievances', icon: DocumentTextRegular, iconActive: DocumentTextFilled },
    { path: '/kanban', label: 'File Movement', icon: BuildingRegular, iconActive: BuildingFilled },
    { path: '/meetings', label: 'Meetings', icon: NotepadRegular, iconActive: NotepadPersonRegular },
    { path: '/analytics', label: 'Analytics', icon: ChartMultipleRegular, iconActive: ChartMultipleFilled },
  ],
  minister: [
    { path: '/dashboard', label: 'Dashboard', icon: HomeRegular, iconActive: HomeFilled },
    { path: '/appointments', label: 'Appointments', icon: CalendarRegular, iconActive: CalendarFilled },
    { path: '/meetings', label: 'Meetings', icon: NotepadRegular, iconActive: NotepadPersonRegular },
    { path: '/grievances', label: 'Grievances', icon: DocumentTextRegular, iconActive: DocumentTextFilled },
    { path: '/analytics', label: 'Analytics', icon: ChartMultipleRegular, iconActive: ChartMultipleFilled },
    { path: '/integrations', label: 'Integrations', icon: LinkMultipleRegular, iconActive: LinkMultipleFilled },
  ],
  ps: [
    { path: '/dashboard', label: 'Dashboard', icon: HomeRegular, iconActive: HomeFilled },
    { path: '/appointments', label: 'Appointments', icon: CalendarRegular, iconActive: CalendarFilled },
    { path: '/meetings', label: 'Meetings', icon: NotepadRegular, iconActive: NotepadPersonRegular },
    { path: '/tasks', label: 'Task Queue', icon: TaskListSquareLtrRegular, iconActive: TaskListSquareLtrFilled },
    { path: '/grievances', label: 'Grievances', icon: DocumentTextRegular, iconActive: DocumentTextFilled },
    { path: '/kanban', label: 'File Movement', icon: BuildingRegular, iconActive: BuildingFilled },
    { path: '/analytics', label: 'Analytics', icon: ChartMultipleRegular, iconActive: ChartMultipleFilled },
    { path: '/integrations', label: 'Integrations', icon: LinkMultipleRegular, iconActive: LinkMultipleFilled },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const { collapsed, toggle, mobileOpen, closeMobile } = useSidebarStore();
  const navigate = useNavigate();

  const navItems = ROLE_NAV[user?.role] || ROLE_NAV.citizen;
  const roleLabel = {
    minister: 'Minister',
    ps: 'Private Secretary',
    staff: 'Office Staff',
    citizen: 'Citizen',
  }[user?.role] || 'User';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && <div className="sidebar-overlay" onClick={closeMobile} />}

      <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${mobileOpen ? 'sidebar--mobile-open' : ''}`}>
        {/* Header */}
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <div className="sidebar__logo-icon">🏛️</div>
            {!collapsed && (
              <div className="sidebar__logo-text">
                <span className="sidebar__logo-title">Ghar Ghar</span>
                <span className="sidebar__logo-subtitle">Minister Office Portal</span>
              </div>
            )}
          </div>
          <button className="sidebar__toggle" onClick={toggle} title={collapsed ? 'Expand' : 'Collapse'}>
            <NavigationRegular />
          </button>
        </div>

        {/* User Info */}
        <div className="sidebar__user">
          <div className="sidebar__avatar">
            <PersonRegular />
          </div>
          {!collapsed && (
            <div className="sidebar__user-info">
              <span className="sidebar__user-name">{user?.name || 'User'}</span>
              <span className="sidebar__user-role">{roleLabel}</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav">
          <div className="sidebar__section-label">{!collapsed && 'NAVIGATION'}</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobile}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
              title={collapsed ? item.label : undefined}
            >
              {({ isActive }) => (
                <>
                  <span className="sidebar__link-icon">
                    {isActive ? <item.iconActive /> : <item.icon />}
                  </span>
                  {!collapsed && <span className="sidebar__link-label">{item.label}</span>}
                  {isActive && <span className="sidebar__link-indicator" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar__footer">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            title={collapsed ? 'Settings' : undefined}
          >
            {({ isActive }) => (
              <>
                <span className="sidebar__link-icon">
                  {isActive ? <SettingsFilled /> : <SettingsRegular />}
                </span>
                {!collapsed && <span className="sidebar__link-label">Settings</span>}
              </>
            )}
          </NavLink>
          <button className="sidebar__link sidebar__logout" onClick={handleLogout} title={collapsed ? 'Logout' : undefined}>
            <span className="sidebar__link-icon"><SignOutRegular /></span>
            {!collapsed && <span className="sidebar__link-label">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
