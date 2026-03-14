import {
  PeopleFilled,
  ShieldKeyholeRegular,
  ServerFilled,
  ArrowTrendingFilled,
} from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/common/StatCard';
import { mockStaffUsers, mockAuditLogs } from '../../utils/mockData';
import useAuthStore from '../../store/authStore';
import '../pages.css';

export default function AdminDashboard() {
  const { user } = useAuthStore();

  return (
    <AppLayout title="Admin Dashboard">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>System Overview ⚙️</h2>
          <p>Monitor users, system health, and audit logs.</p>
        </div>

        <div className="dashboard__stats">
          <StatCard title="Total Users" value={mockStaffUsers.length} icon={PeopleFilled} color="#2563EB" trend="up" trendValue="2" delay={0} />
          <StatCard title="Active Sessions" value={5} icon={ServerFilled} color="#059669" delay={60} />
          <StatCard title="Audit Events Today" value={mockAuditLogs.length} icon={ShieldKeyholeRegular} color="#7C3AED" delay={120} />
          <StatCard title="System Uptime" value="99.8%" icon={ArrowTrendingFilled} color="#0891B2" delay={180} />
        </div>

        <div className="dashboard__two-col">
          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>Recent Audit Events</h3>
              <span className="dashboard__section-link">View All →</span>
            </div>
            <div className="audit-log animate-fade-in-up" style={{ animationDelay: '150ms' }}>
              {mockAuditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="audit-item">
                  <div className="audit-item__icon">
                    <ShieldKeyholeRegular />
                  </div>
                  <div className="audit-item__content">
                    <div className="audit-item__action">{log.action}</div>
                    <div className="audit-item__detail">{log.detail}</div>
                    <div className="audit-item__meta">
                      <span>👤 {log.user}</span>
                      <span>🕐 {new Date(log.timestamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                      <span>🌐 {log.ip}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard__section">
            <div className="dashboard__section-header">
              <h3>User Accounts</h3>
            </div>
            <div className="users-table-wrap animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockStaffUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{u.name}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{u.email}</div>
                      </td>
                      <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                      <td>
                        <span className={`status-dot status-dot--${u.status}`}>
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
