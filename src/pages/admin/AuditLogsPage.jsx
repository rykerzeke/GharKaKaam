import { ShieldKeyholeRegular } from '@fluentui/react-icons';
import AppLayout from '../../components/layout/AppLayout';
import { mockAuditLogs } from '../../utils/mockData';
import '../pages.css';

export default function AuditLogsPage() {
  return (
    <AppLayout title="Audit Logs">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Audit Trail 🔒</h2>
          <p>Complete log of all system actions and changes.</p>
        </div>
        <div className="audit-log animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {mockAuditLogs.map((log) => (
            <div key={log.id} className="audit-item">
              <div className="audit-item__icon">
                <ShieldKeyholeRegular />
              </div>
              <div className="audit-item__content">
                <div className="audit-item__action">{log.action}</div>
                <div className="audit-item__detail">{log.detail}</div>
                <div className="audit-item__meta">
                  <span>👤 {log.user}</span>
                  <span>📌 {log.entity}</span>
                  <span>🕐 {new Date(log.timestamp).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <span>🌐 {log.ip}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
