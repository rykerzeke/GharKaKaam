import AppLayout from '../../components/layout/AppLayout';
import { mockGrievances } from '../../utils/mockData';
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../utils/constants';
import '../pages.css';

const COLUMNS = [
  { key: 'submitted', title: 'Incoming' },
  { key: 'triaged', title: 'Triaged' },
  { key: 'in_progress', title: 'In Progress' },
  { key: 'review', title: 'Under Review' },
  { key: 'approved', title: 'Approved' },
  { key: 'resolved', title: 'Resolved' },
];

export default function KanbanPage() {
  return (
    <AppLayout title="File Movement">
      <div className="dashboard">
        <div className="dashboard__greeting animate-fade-in-up">
          <h2>Desk-to-Desk Workflow 📂</h2>
          <p>Drag and move files between processing stages.</p>
        </div>

        <div className="kanban animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {COLUMNS.map((col) => {
            const items = mockGrievances.filter(g => g.status === col.key);
            const statusCfg = STATUS_CONFIG[col.key];
            return (
              <div key={col.key} className="kanban__column">
                <div className="kanban__column-header">
                  <span className="kanban__column-title" style={{ color: statusCfg?.color }}>
                    {col.title}
                  </span>
                  <span className="kanban__column-count">{items.length}</span>
                </div>
                {items.map((g) => (
                  <div key={g.id} className="kanban__card">
                    <div className="kanban__card-id">{g.trackingId}</div>
                    <div className="kanban__card-title">{g.subject}</div>
                    <div className="kanban__card-meta">
                      <span style={{ color: PRIORITY_CONFIG[g.priority]?.color, fontWeight: 600 }}>
                        {PRIORITY_CONFIG[g.priority]?.label}
                      </span>
                      <span>{g.assignedTo || 'Unassigned'}</span>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>
                    No items
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
