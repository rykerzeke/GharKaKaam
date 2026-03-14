import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useThemeStore from './store/themeStore';
import useAuthStore from './store/authStore';

// Auth
import LoginPage from './pages/auth/LoginPage';

// Dashboards
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import StaffDashboard from './pages/staff/StaffDashboard';
import MinisterDashboard from './pages/minister/MinisterDashboard';
import PSDashboard from './pages/ps/PSDashboard';

// Grievances
import GrievanceListPage from './pages/grievances/GrievanceListPage';
import GrievanceFormPage from './pages/grievances/GrievanceFormPage';

// Staff
import TaskQueuePage from './pages/staff/TaskQueuePage';
import KanbanPage from './pages/staff/KanbanPage';

// Minister
import AppointmentsPage from './pages/minister/AppointmentsPage';

// (Admin/UserManagement pages removed — PS role uses shared operational pages)

// Shared
import AnalyticsPage from './pages/analytics/AnalyticsPage';
import SettingsPage from './pages/settings/SettingsPage';
import IntegrationsPage from './pages/integrations/IntegrationsPage';
import TrackingPage from './pages/citizen/TrackingPage';
import MeetingsPage from './pages/meetings/MeetingsPage';

// ── Dashboard Router (role-based) ──
function DashboardRouter() {
  const { user } = useAuthStore();
  switch (user?.role) {
    case 'minister': return <MinisterDashboard />;
    case 'staff': return <StaffDashboard />;
    case 'ps': return <PSDashboard />;
    default: return <CitizenDashboard />;
  }
}

// ── Protected Route ──
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const { theme } = useThemeStore();
  const { restoreSession } = useAuthStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    restoreSession();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
        <Route path="/grievances" element={<ProtectedRoute><GrievanceListPage /></ProtectedRoute>} />
        <Route path="/grievances/new" element={<ProtectedRoute><GrievanceFormPage /></ProtectedRoute>} />
        <Route path="/tracking" element={<ProtectedRoute><TrackingPage /></ProtectedRoute>} />
        <Route path="/tasks" element={<ProtectedRoute><TaskQueuePage /></ProtectedRoute>} />
        <Route path="/kanban" element={<ProtectedRoute><KanbanPage /></ProtectedRoute>} />
        <Route path="/appointments" element={<ProtectedRoute><AppointmentsPage /></ProtectedRoute>} />
        <Route path="/meetings" element={<ProtectedRoute><MeetingsPage /></ProtectedRoute>} />

        <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
        <Route path="/integrations" element={<ProtectedRoute><IntegrationsPage /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

        {/* Default */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
