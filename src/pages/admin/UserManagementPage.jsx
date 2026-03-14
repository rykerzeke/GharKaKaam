import AppLayout from '../../components/layout/AppLayout';
import { mockStaffUsers } from '../../utils/mockData';
import '../pages.css';

export default function UserManagementPage() {
  return (
    <AppLayout title="User Management">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>User Accounts 👥</h2>
          <p>Manage portal users, roles, and permissions.</p>
        </div>
        <div className="users-table-wrap animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
              </tr>
            </thead>
            <tbody>
              {mockStaffUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{u.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{u.email}</div>
                  </td>
                  <td>{u.department}</td>
                  <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                  <td>
                    <span className={`status-dot status-dot--${u.status}`}>{u.status}</span>
                  </td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                    {new Date(u.lastLogin).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
